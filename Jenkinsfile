pipeline {
    agent any

    triggers {
        githubPush()
    }

    environment {
        APP_NAME        = 'cloud-devops-api'
        DOCKER_HUB_USER = 'sakha2211'
        STAGING_PORT    = '3001'
        PROD_PORT       = '3000'
    }

    options {
        timeout(time: 20, unit: 'MINUTES')
        retry(1)
    }

    stages {
        stage('1. Lint & Test Gauntlet') {
            steps {
                echo "=== Running CI Quality Gate for ${APP_NAME} ==="
                sh '''
                    echo "[CI] Validating JavaScript syntax..."
                    node -c server.js
                    node -c server.test.js
                    echo "[CI] Executing unit test suite..."
                    node server.test.js
                '''
            }
        }

        stage('2. Build & Tag Docker Image') {
            steps {
                script {
                    def shortCommit = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG = "${DOCKER_HUB_USER}/${APP_NAME}:v${env.BUILD_NUMBER}-${shortCommit}"
                    echo "=========================================="
                    echo "Building Production Image: ${env.IMAGE_TAG}"
                    echo "=========================================="
                }
                sh '''
                    docker build -t $IMAGE_TAG .
                '''
            }
        }

        stage('3. Deploy to Staging') {
            steps {
                echo "=== Deploying to Staging Environment on Port ${STAGING_PORT} ==="
                sh '''
                    docker rm -f staging-app || true
                    docker run -d --name staging-app -p $STAGING_PORT:3000 $IMAGE_TAG
                    sleep 2
                    echo "[SMOKE TEST] Performing automated health check on Staging..."
                    curl -s -f http://localhost:$STAGING_PORT/ || (echo "Health check failed!" && exit 1)
                    echo ""
                    echo "[SMOKE TEST] Staging is Healthy and ready for QA inspection!"
                '''
            }
        }

        stage('4. Production Gate Approval') {
            options {
                timeout(time: 15, unit: 'MINUTES')
            }
            input {
                message "Staging passed all smoke tests. Approve deployment to PRODUCTION?"
                ok "Approve & Deploy Live"
                submitter "sakha2211"
            }
            steps {
                echo "Deployment authorization granted by DevOps Lead!"
            }
        }

        stage('5. Deploy to Production') {
            steps {
                echo "=== DEPLOYING TO LIVE PRODUCTION (Port ${PROD_PORT}) ==="
                sh '''
                    docker rm -f prod-app || true
                    docker run -d --name prod-app -p $PROD_PORT:3000 $IMAGE_TAG
                    sleep 2
                    echo "[VERIFICATION] Testing live Production endpoint..."
                    curl -s -f http://localhost:$PROD_PORT/
                    echo ""
                    echo "=========================================="
                    echo "PRODUCTION RELEASE DEPLOYED SUCCESSFULLY!"
                    echo "=========================================="
                '''
            }
        }
    }

    post {
        always {
            echo "Pipeline run #${env.BUILD_NUMBER} completed."
            cleanWs()
        }
        success {
            echo "=== [SLACK / TEAMS ALERT] Deployment to Production was 100% SUCCESSFUL! ==="
        }
        failure {
            echo "=== [ALERT] Build #${env.BUILD_NUMBER} failed! Halting deployment. ==="
        }
        aborted {
            echo "=== [RELEASE CANCELLED] Production deployment was safely aborted at the approval gate. ==="
        }
    }
}
