pipeline {
    agent any

    triggers {
        githubPush()
    }

    stages {
        stage('1. Checkout & Audit') {
            steps {
                echo '=== [CAPSTONE] Webhook Triggered Build Started! ==='
                echo "Processing commit: ${env.GIT_COMMIT}"
                echo "Triggered on branch: ${env.GIT_BRANCH}"

                sh '''
                    echo "[AUDIT] Checking workspace contents:"
                    ls -la
                '''
            }
        }
    }

    post {
        always {
            echo "Capstone Pipeline Build #${env.BUILD_NUMBER} completed."
        }
    }
}
