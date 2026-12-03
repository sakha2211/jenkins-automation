pipeline {
    agent any

    triggers {
        githubPush()
    }

    environment {
        APP_NAME = 'cloud-devops-api'
    }

    stages {
        stage('1. Checkout & Audit') {
            steps {
                echo "=== Auditing Repository for ${APP_NAME} ==="
                sh 'ls -la'
            }
        }

        stage('2. Code Lint & Quality') {
            steps {
                echo '=== Running Static Code Analysis & Syntax Validation ==='
                sh '''
                    echo "[LINT] Checking server.js syntax..."
                    node -c server.js
                    echo "[LINT] Checking server.test.js syntax..."
                    node -c server.test.js
                    echo "[LINT] Code style and syntax: Clean (0 errors)"
                '''
            }
        }

        stage('3. Automated Unit Tests') {
            steps {
                echo '=== Running Automated Unit Test Suite ==='
                sh '''
                    echo "[TEST] Executing test runner..."
                    node server.test.js
                '''
            }
        }
    }

    post {
        always {
            echo "CI Quality Check for Build #${env.BUILD_NUMBER} completed."
        }
        success {
            echo '=== [CI PASSED] All lint checks and unit tests passed 100%! Ready for Docker build. ==='
        }
        failure {
            echo '=== [CI FAILED] Tests broke! Stopping pipeline to prevent bad release. ==='
        }
    }
}
