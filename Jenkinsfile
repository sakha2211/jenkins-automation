pipeline {
    agent any

    environment {
        MY_API_KEY   = credentials('app-api-token')
        DOCKER_CREDS = credentials('docker-credentials')
    }

    stages {
        stage('1. Verify Secret Masking') {
            steps {
                echo '=== Demonstrating Jenkins Secret Masking ==='
                sh '''
                    echo "The username is: $DOCKER_CREDS_USR"
                    echo "The password is: $DOCKER_CREDS_PSW"
                    echo "The API Key is : $MY_API_KEY"
                '''
            }
        }

        stage('2. Simulate Authenticated Cloud Action') {
            steps {
                echo '=== Using Credentials Safely in a Deployment Step ==='
                sh '''
                    echo "[SIMULATION] Logging into Docker Hub as user: $DOCKER_CREDS_USR"
                    echo "[SIMULATION] Performing API handshake using key: $MY_API_KEY"
                '''
            }
        }
    }

    post {
        always {
            echo 'Secure stage execution complete. No secrets leaked!'
        }
    }
}
