pipeline {
    agent any

    tools {
        nodejs 'node20'
    }

    environment {
        APP_NAME = 'node-jenkins-app'
        DEPLOY_DIR = '/var/www/node-jenkins-app'
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/amitlamba12/cicd.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                sshagent(['server-ssh-key']) {
                    sh """
                    ssh user@SERVER_IP << EOF
                      mkdir -p ${DEPLOY_DIR}
                      cd ${DEPLOY_DIR}
                      if [ ! -d ".git" ]; then
                        git clone https://github.com/amitlamba12/cicd.git.
                      else
                        git pull origin main
                      fi
                      npm ci
                      pm2 restart ${} || pm2 start index.js --name ${APP_NAME}
                    EOF
                    """
                }
            }
        }
    }

    post {
        success {
            echo '✅ CI/CD Pipeline executed successfully'
        }
        failure {
            echo '❌ CI/CD Pipeline failed'
        }
    }
}
