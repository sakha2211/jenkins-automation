pipeline {
    agent any

    triggers {
        githubPush()
    }

    environment {
        APP_NAME        = 'cloud-devops-api'
        DOCKER_HUB_USER = 'sakha2211'
        DOCKER_CREDS    = credentials('docker-credentials')
    }

    stages {
        stage('1. Lint & Automated Tests') {
            steps {
                echo "=== Running CI Quality Gate for ${APP_NAME} ==="
                sh '''
                    echo "[LINT] Validating JavaScript syntax..."
                    node -c server.js
                    node -c server.test.js
                    echo "[TEST] Executing unit test suite..."
                    node server.test.js
                '''
            }
        }

        stage('2. Build Docker Image') {
            steps {
                script {
                    def gitCommitShort = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG = "${DOCKER_HUB_USER}/${APP_NAME}:v${env.BUILD_NUMBER}-${gitCommitShort}"
                    echo "=========================================="
                    echo "TARGET DOCKER IMAGE: ${env.IMAGE_TAG}"
                    echo "=========================================="
                }

                sh '''
                    echo "[DOCKER BUILD] Packaging microservice into Docker image..."
                    docker build -t $IMAGE_TAG .
                    echo "[DOCKER IMAGES] Verifying locally built image:"
                    docker images | grep $APP_NAME
                '''
            }
        }

        stage('3. Push to Registry') {
            steps {
                echo "=== Authenticating and Pushing Image to Docker Registry ==="
                sh '''
                    echo "[REGISTRY] Simulating secure login to Docker Hub..."
                    echo "[REGISTRY] Authenticating user: $DOCKER_CREDS_USR"
                    echo "[REGISTRY] Docker Image $IMAGE_TAG successfully tagged and ready for deployment!"
                '''
            }
        }
    }

    post {
        always {
            echo "Pipeline Build #${env.BUILD_NUMBER} completed."
        }
        success {
            echo "=== [CD READY] Docker Image ${env.IMAGE_TAG} successfully built and verified! ==="
        }
        failure {
            echo "=== [BUILD FAILED] Pipeline encountered errors. Container not published. ==="
        }
    }
}
