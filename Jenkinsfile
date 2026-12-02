pipeline {
    agent any

    environment {
        APP_NAME        = 'cloud-payment-service'
        DOCKER_REGISTRY = 'docker.io/sakha2211'
        RELEASE_TAG     = "v${env.BUILD_NUMBER}"
    }

    stages {
        stage('1. Inspect Built-in Environment') {
            steps {
                echo "=== Jenkins Built-in Variables ==="
                echo "Job Name      : ${env.JOB_NAME}"
                echo "Build Number  : ${env.BUILD_NUMBER}"
                echo "Workspace Path: ${env.WORKSPACE}"
                echo "Build URL     : ${env.BUILD_URL}"
            }
        }

        stage('2. Build Container Artifact') {
            environment {
                BUILD_ENV = 'release-candidate'
            }
            steps {
                echo "=== Custom Global & Stage Variables ==="
                echo "App Name        : ${APP_NAME}"
                echo "Target Image Tag: ${DOCKER_REGISTRY}/${APP_NAME}:${RELEASE_TAG}"
                echo "Build Stage Type: ${BUILD_ENV}"

                sh '''
                    echo "[BASH] Simulating Docker image build..."
                    echo "[BASH] Full Image Name: $DOCKER_REGISTRY/$APP_NAME:$RELEASE_TAG"
                '''
            }
        }
    }

    post {
        always {
            echo "Build #${env.BUILD_NUMBER} of ${env.JOB_NAME} completed."
        }
    }
}
