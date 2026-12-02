pipeline {
    agent any

    stages {
        stage('1. System Diagnostics') {
            steps {
                echo '=== Running Multi-line Shell Script ==='
                sh '''
                    echo "[INFO] Checking Cloud System Info..."
                    whoami
                    uptime
                    free -m
                '''
            }
        }

        stage('2. Build & Capture Git Metadata') {
            steps {
                script {
                    def shortCommit = sh(
                        script: 'git rev-parse --short HEAD', 
                        returnStdout: true
                    ).trim()
                    
                    echo "=========================================="
                    echo "Building Artifact for Commit: ${shortCommit}"
                    echo "=========================================="
                }
                sh '''
                    mkdir -p output
                    echo "Build Artifact Verified" > output/status.txt
                '''
            }
        }
    }

    post {
        always {
            echo '=== [POST: ALWAYS] Pipeline execution finished ==='
        }
        success {
            echo '=== [POST: SUCCESS] All checks passed! Ready for next step ==='
        }
        failure {
            echo '=== [POST: FAILURE] Alert! Build broke! Notifying team... ==='
        }
        cleanup {
            echo '=== [POST: CLEANUP] Cleaning up temporary build artifacts ==='
            sh 'rm -rf output'
        }
    }
}
