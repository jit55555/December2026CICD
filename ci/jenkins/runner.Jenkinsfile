pipeline {
  agent any                                   // run on the Jenkins machine itself (Windows)

  parameters {                                // shows "Build with Parameters"
    choice(name: 'SUITE', choices: ['smoke', 'sanity', 'regression', 'e2e', 'custom'])
    string(name: 'CUSTOM_GREP', defaultValue: '', description: 'For SUITE=custom, e.g. @smoke|@pim')
    choice(name: 'BROWSER', choices: ['chromium', 'firefox', 'webkit'])
  }

  options {
    timestamps()
    timeout(time: 60, unit: 'MINUTES')
    disableConcurrentBuilds()                 // one run at a time; others wait in the queue
  }

  environment {
    CI = 'true'                               // turns on retries in playwright.config.ts
    PLAYWRIGHT_BROWSERS_PATH = 'C:\\ProgramData\\ms-playwright'   // download browsers once
  }

  stages {
    stage('Prepare') {
      steps {
        script {
          env.GREP = params.SUITE == 'custom' ? params.CUSTOM_GREP : "@${params.SUITE}"
          currentBuild.description = "${env.GREP} on ${params.BROWSER}"
        }
      }
    }
    stage('Install') {
      steps {
        bat 'npm ci'                                          // bat = Windows command (sh on Linux)
        bat "npx playwright install ${params.BROWSER}"
      }
    }
    stage('Test') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'orangehrm-admin',
            usernameVariable: 'ADMIN_USERNAME', passwordVariable: 'ADMIN_PASSWORD')]) {
          bat "npx playwright test --grep \"${env.GREP}\" --project=${params.BROWSER}"
        }
      }
    }
  }

  post {
    always {                                  // runs even when tests fail
      junit allowEmptyResults: true, testResults: 'reports/junit/results.xml'
      publishHTML(target: [reportName: 'Playwright Report', reportDir: 'reports/html',
                           reportFiles: 'index.html', keepAll: true, allowMissing: true])
      archiveArtifacts artifacts: 'reports/**, test-results/**', allowEmptyArchive: true
    }
  }
}