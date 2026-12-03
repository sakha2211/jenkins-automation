pipeline {
    agent any

    options {
        timeout(time: 10, unit: 'MINUTES')
        retry(1)
    }

    stages {
        stage('1. Build Application') {
            steps {
                echo 'Compiling source code...'
                sh 'mkdir -p build && echo "Compiled App v1.0" > build/app.bin'
            }
        }

        stage('2. Parallel Quality Gates') {
            parallel {
                stage('Unit Tests') {
                    steps {
                        echo '[TEST-1] Running unit tests...'
                        sh 'sleep 2 && echo "Unit tests: 25/25 passed!"'
                    }
                }
                stage('Security Audit') {
                    steps {
                        echo '[TEST-2] Scanning for vulnerabilities...'
                        sh 'sleep 2 && echo "Security scan: 0 critical vulnerabilities"'
                    }
                }
                stage('Code Linting') {
                    steps {
                        echo '[TEST-3] Checking code style and formatting...'
                        sh 'sleep 2 && echo "Linting passed: Code style clean!"'
                    }
                }
            }
        }

        stage('3. Production Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo '=== Deploying to Live Production Server ==='
                sh 'echo "Application deployed to production successfully!"'
            }
        }
    }

    post {
        always {
            echo 'Build complete. Performing deep workspace hygiene...'
            cleanWs()
        }
        success {
            echo 'All parallel tests and deployment stages finished green!'
        }
    }
}
