// Declarative pipeline for the OrangeHRM Playwright suite.
// Needs plugins: Pipeline, Git, Docker Pipeline, Credentials Binding, JUnit, HTML Publisher.
// Credential: "orangehrm-admin" (Username with password) holding the app login.
pipeline {
  agent {
    docker {
      // Must match the @playwright/test version in package.json
      image 'mcr.microsoft.com/playwright:v1.66.0-noble'
      args '--ipc=host'
    }
  }

  parameters {
    choice(name: 'SUITE', choices: ['smoke', 'sanity', 'regression', 'e2e'], description: 'Which tagged suite to run')
    choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit'], description: 'Browser project')
    string(name: 'BASE_URL', defaultValue: 'https://opensource-demo.orangehrmlive.com', description: 'Application URL')
    string(name: 'WORKERS', defaultValue: '2', description: 'Parallel workers')
  }

  triggers {
    // Smoke on every push is driven by the Git webhook (GitHub/GitLab plugin).
    // Nightly regression needs the "Parameterized Scheduler" plugin:
    // parameterizedCron('H 2 * * * %SUITE=regression')
    pollSCM('H/15 * * * *')
  }

  options {
    timestamps()
    timeout(time: 60, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '20'))
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    HOME = "${env.WORKSPACE}"          // npm cache inside the workspace in the container
    BASE_URL = "${params.BASE_URL}"
    WORKERS = "${params.WORKERS}"
  }

  stages {
    stage('Install') {
      steps {
        sh 'node -v && npm -v'
        sh 'npm ci'
      }
    }

    stage('Type check') {
      steps {
        sh 'npm run typecheck'
      }
    }

    stage('Test') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'orangehrm-admin',
                                          usernameVariable: 'ADMIN_USERNAME',
                                          passwordVariable: 'ADMIN_PASSWORD')]) {
          sh "npx playwright test --grep @${params.SUITE} --project=${params.BROWSER}"
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'reports/junit/results.xml'
      publishHTML(target: [
        reportName: 'Playwright Report',
        reportDir: 'reports/html',
        reportFiles: 'index.html',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: true
      ])
      archiveArtifacts artifacts: 'reports/**, test-results/**', allowEmptyArchive: true
    }
    failure {
      echo "Suite ${params.SUITE} failed on ${params.BROWSER}. Open 'Playwright Report' for traces and screenshots."
    }
  }
}
