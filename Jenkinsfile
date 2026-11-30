pipeline {
    agent any
    stages {
        stage('1. Checkout Code') {
            steps {
                echo 'Cloning repository from GitHub into the Agent Workspace...'
                sh 'ls -la'
            }
        }
        stage('2. Cloud Environment Check') {
            steps {
                echo 'Checking the Cloud Server hardware...'
                sh 'uname -a'
                sh 'df -h'
            }
        }
    }
}
