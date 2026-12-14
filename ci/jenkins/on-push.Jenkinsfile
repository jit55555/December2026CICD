pipeline {
  agent any                                   // needs a checkout to see what changed
  triggers { pollSCM('H/2 * * * *') }         // check GitHub about every 2 minutes for new commits
  stages {
    stage('Smoke') {
      steps { build job: 'OrangeHRM-Runner', parameters: [string(name: 'SUITE', value: 'smoke')] }
    }
  }
}