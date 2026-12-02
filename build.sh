#!/bin/bash
docker exec jenkins-cloud java -jar /tmp/jenkins-cli.jar -s http://localhost:8080/ -http -auth sakha2211:admin123 build cloud-devops-pipeline -v -f
