pipeline {
  agent none                                  // only calls other jobs, needs no workspace

  triggers { cron('H 9 * * 1-5') }            // around 09:00, Monday to Friday

  stages {
    stage('Is the site up?') {
      agent any
      steps {
        script {
          def code = bat(returnStdout: true,
            script: '@curl -s -o NUL -w "%%{http_code}" -m 30 https://opensource-demo.orangehrmlive.com/web/index.php/auth/login').trim()
          env.SITE_UP = (code == '200') ? 'true' : 'false'
          env.TODAY = bat(returnStdout: true, script: '@powershell -NoProfile -Command "(Get-Date).DayOfWeek"').trim()
          if (env.SITE_UP != 'true') { currentBuild.result = 'NOT_BUILT' }
        }
      }
    }
    stage('Smoke') {
      when { expression { env.SITE_UP == 'true' } }
      steps { build job: 'OrangeHRM-Runner', parameters: [string(name: 'SUITE', value: 'smoke')] }
    }
    stage('Sanity') {                         // reached only if Smoke passed
      when { expression { env.SITE_UP == 'true' } }
      steps { build job: 'OrangeHRM-Runner', parameters: [string(name: 'SUITE', value: 'sanity')] }
    }
    stage('E2E on Mondays') {
      when { expression { env.SITE_UP == 'true' && env.TODAY == 'Monday' } }
      steps { build job: 'OrangeHRM-Runner', parameters: [string(name: 'SUITE', value: 'e2e')] }
    }
  }
}
