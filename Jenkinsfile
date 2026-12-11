pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Build Docker Image') {
            steps { sh 'docker build -t applegame:latest .' }
        }
        stage('Test') {
            steps { sh 'echo "Build OK - no unit tests yet, skipping npm test"' }
        }
        stage('Deploy Locally') {
            steps {
                sh 'docker stop applegame || true'
                sh 'docker rm applegame || true'
                sh 'docker run -d -p 3000:3000 --name applegame applegame:latest'
            }
        }
    }
}
