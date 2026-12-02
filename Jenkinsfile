pipeline {
    agent any

    parameters {
        choice(name: 'ENVIRONMENT', choices: ['development', 'staging', 'production'], description: 'Where should this app be deployed?')
        string(name: 'APP_VERSION', defaultValue: '1.0.0', description: 'Application release version tag')
        booleanParam(name: 'SKIP_TESTS', defaultValue: false, description: 'Check this box to skip test execution')
    }

    stages {
        stage('1. Print Build Configuration') {
            steps {
                echo "=== Parameter Summary ==="
                echo "Target Environment: ${params.ENVIRONMENT}"
                echo "Deploying Version : ${params.APP_VERSION}"
                echo "Skip Tests Flag   : ${params.SKIP_TESTS}"
            }
        }

        stage('2. Conditional Testing') {
            steps {
                script {
                    if (params.SKIP_TESTS) {
                        echo "[WARN] Tests skipped by user configuration."
                    } else {
                        echo "[INFO] Running automated test suite for version ${params.APP_VERSION}..."
                        sh 'echo "All unit tests passed successfully!"'
                    }
                }
            }
        }

        stage('3. Deploy') {
            steps {
                echo "Deploying version ${params.APP_VERSION} to [${params.ENVIRONMENT}] cloud server..."
                sh """
                    echo "Deployment to ${params.ENVIRONMENT} completed at \$(date)"
                """
            }
        }
    }
}
