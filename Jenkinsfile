pipeline {
    agent any

    stages {
        stage('1. Declarative Check') {
            steps {
                echo 'Running standard Declarative steps...'
                sh 'git --version'
            }
        }

        stage('2. Dynamic Logic (Hybrid)') {
            steps {
                echo 'Entering the script block for custom Groovy logic...'
                script {
                    def environmentName = "production"
                    if (environmentName == "production") {
                        echo "Deploying carefully to the ${environmentName} server!"
                    } else {
                        echo "Deploying to a test server."
                    }
                }
            }
        }
    }
}
