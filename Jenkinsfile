pipeline {
    agent any

    stages {
        stage('1. Build Release Artifact') {
            steps {
                echo '=== Compiling Application Package ==='
                sh '''
                    mkdir -p output/bin
                    echo "Application Binary v1.0.${BUILD_NUMBER}" > output/bin/app.bin
                    echo "Release Metadata: Generated at $(date)" > output/release-notes.txt
                    ls -la output/bin/
                '''

                echo 'Stashing binary files for subsequent stages...'
                stash name: 'compiled-app', includes: 'output/**'
            }
        }

        stage('2. Quality Verification') {
            steps {
                echo '=== Verifying Stashed Package ==='
                sh 'rm -rf output'
                unstash 'compiled-app'
                sh '''
                    echo "[VERIFY] Checking restored files:"
                    cat output/bin/app.bin
                    cat output/release-notes.txt
                '''
            }
        }

        stage('3. Archive Final Artifacts') {
            steps {
                echo '=== Archiving Release Files for Permanent Download ==='
                archiveArtifacts artifacts: 'output/**', fingerprint: true
            }
        }
    }

    post {
        always {
            echo 'Build and Archival process completed!'
            cleanWs()
        }
    }
}
