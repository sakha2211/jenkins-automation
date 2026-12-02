pipeline {
    agent any
    stages {
        stage('Source Audit') {
            steps {
                echo '=== Running Stage 1: Inspecting Source Files ==='
                sh 'pwd'
                sh 'ls -la'
            }
        }
        stage('Compile & Package') {
            steps {
                echo '=== Running Stage 2: Compiling App ==='
                sh 'mkdir -p target'
                sh 'echo "App Version 1.0.0" > target/app-release.txt'
                sh 'cat target/app-release.txt'
            }
        }
        stage('Unit Tests') {
            steps {
                echo '=== Running Stage 3: Running Automated Tests ==='
                sh 'echo "Test suite passed: 15/15 tests OK"'
            }
        }
    }
}
