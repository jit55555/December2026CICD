pipeline {
  agent none
  triggers { cron('H 1 * * *') }              // around 01:00 every night
  stages {
    stage('Regression') {
      steps { build job: 'OrangeHRM-Runner', parameters: [string(name: 'SUITE', value: 'regression')] }
    }
    stage('Smoke on Firefox') {
      steps {
        build job: 'OrangeHRM-Runner', propagate: false,     // propagate:false = don't fail this job
          parameters: [string(name: 'SUITE', value: 'smoke'), string(name: 'BROWSER', value: 'firefox')]
      }
    }
  }
}
