
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    environment {
        IMAGE_NAME = 'ramvishnu/ev-mod-frontend'
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {

        stage('GitHub Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build \
                      -t $IMAGE_NAME:$IMAGE_TAG \
                      ./frontend
                '''
            }
        }

        stage('Docker Hub Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        export DOCKER_CONFIG=$(mktemp -d)
                        trap 'rm -rf "$DOCKER_CONFIG"' EXIT

                        echo "$DOCKER_TOKEN" | docker login \
                          -u "$DOCKER_USER" --password-stdin

                        docker push $IMAGE_NAME:$IMAGE_TAG
                    '''
                }
            }
        }

        stage('Docker Run') {
            steps {
                sh '''
                    docker rm -f ev-mod-frontend || true

                    docker run -d \
                      --name ev-mod-frontend \
                      -p 127.0.0.1:3000:3000 \
                      $IMAGE_NAME:$IMAGE_TAG
                '''
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                    echo "Waiting for Next.js to start..."

                    curl --fail --silent --show-error \
                      --retry 15 \
                      --retry-all-errors \
                      --retry-delay 3 \
                      --max-time 10 \
                      http://127.0.0.1:3000/ \
                      -o /dev/null

                    echo "Frontend smoke test passed!"
                '''
            }
        }
    }

    post {
        success {
            echo 'EV-MOD deployment successful!'
            echo "Docker Image: ${IMAGE_NAME}:${IMAGE_TAG}"
            echo 'Application: http://localhost:3000'
        }

        failure {
            echo 'Pipeline failed! Check the logs.'

            sh '''
                docker ps -a
                docker logs --tail 50 ev-mod-frontend || true
            '''
        }
    }
}

