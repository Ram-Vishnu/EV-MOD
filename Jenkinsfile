pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {
        stage('GitHub Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                sh 'java -version'
                sh 'node --version'
                sh 'npm --version'
                sh 'docker --version'
                sh 'docker ps'
            }
        }

        stage('Project Structure') {
            steps {
                sh 'ls -la'
            }
        }
    }

    post {
        success {
            echo 'EV-MOD Pipeline Successful'
        }
        failure {
            echo 'EV-MOD Pipeline Failed'
        }
    }
}
