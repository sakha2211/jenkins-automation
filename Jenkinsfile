pipeline {
    agent any

    environment {
        APP_VERSION = "2.0.${env.BUILD_NUMBER}"
    }

    stages {
        stage('1. Build & Test') {
            steps {
                echo "Compiling application version ${APP_VERSION}..."
                sh 'echo "Automated test suite passed: 100% OK"'
            }
        }

        stage('2. Deploy to Staging') {
            steps {
                echo "Deploying version ${APP_VERSION} to STAGING environment..."
                sh 'echo "Staging health checks: Healthy (HTTP 200)"'
            }
        }

        stage('3. Production Approval Gate') {
            input {
                message "Has QA verified Staging? Approve deployment to PRODUCTION?"
                ok "Approve Release"
                submitter "sakha2211"
            }
            steps {
                echo "Authorization granted by authorized DevOps engineer!"
            }
        }

        stage('4. Deploy to Production') {
            steps {
                echo "=========================================="
                echo "DEPLOYING TO PRODUCTION LIVE"
                echo "=========================================="
                sh """
                    echo "Release live at \$(date)"
                """
            }
        }
    }

    post {
        always {
            echo "Pipeline run completed."
        }
        success {
            echo "Production release succeeded with zero downtime!"
        }
        aborted {
            echo "Release was safely cancelled by the engineer."
        }
    }
}
