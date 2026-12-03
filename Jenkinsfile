pipeline {
    agent none

    stages {
        stage('1. Environment Audit') {
            agent {
                label 'built-in'
            }
            steps {
                echo '=== Running on Built-in Cloud Agent ==='
                sh 'uname -a'
                sh 'cat /etc/os-release | grep PRETTY_NAME'
            }
        }

        stage('2. Frontend Build (Node Simulation)') {
            agent any
            steps {
                echo '=== Running Frontend Packaging Stage ==='
                sh '''
                    echo "[NODE-ENV] Building frontend static assets..."
                    mkdir -p dist
                    echo "<h1>DevOps Web App v1.0</h1>" > dist/index.html
                    ls -la dist/
                '''
            }
        }

        stage('3. Backend Compile Stage') {
            agent any
            steps {
                echo '=== Running Backend API Packaging Stage ==='
                sh '''
                    echo "[BACKEND-ENV] Compiling API microservice..."
                    mkdir -p target
                    echo "Microservice binary verified" > target/app.jar
                    ls -la target/
                '''
            }
        }
    }

    post {
        always {
            echo 'Distributed pipeline completed successfully across agents.'
        }
    }
}
