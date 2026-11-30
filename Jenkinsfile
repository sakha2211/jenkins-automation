// Defines a Declarative Pipeline
pipeline {
    // Runs this build on any available agent/executor in our Cloud Jenkins
    agent any

    // Contains all the stages of our CI/CD process
    stages {
        // Stage 1: Verify our Cloud Server specs
        stage('Cloud Health Check') {
            steps {
                // Prints a message in the Jenkins Console Output
                echo 'Jenkins is running in the Cloud using ZERO laptop storage!'
                
                // Runs Linux shell commands on the Cloud Server (NOT your laptop)
                sh 'uname -a'
                sh 'df -h'
            }
        }
    }
}