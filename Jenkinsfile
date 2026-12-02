pipeline {
    agent any

    // Defines automated triggers for this pipeline
    triggers {
        // Trigger 1: Poll GitHub every 2 minutes for changes
        pollSCM('H/2 * * * *')
        
        // Trigger 2: Also run automatically every midnight (00:00)
        cron('H 0 * * *')
    }

    stages {
        stage('1. Build Trigger Info') {
            steps {
                echo '=== Pipeline Triggered Automatically or via CLI! ==='
                
                // Print the current time on the Cloud Agent
                sh 'date'
            }
        }

        stage('2. Source Code Status') {
            steps {
                script {
                    def commitHash = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    echo "Processing Git Commit: ${commitHash}"
                }
            }
        }
    }

    post {
        always {
            echo 'Build cycle completed successfully.'
        }
    }
}