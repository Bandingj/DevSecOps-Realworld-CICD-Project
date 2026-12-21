# Banding Jawara’s DevSecOps CI/CD Project

Banding Drammeh Jawara’s implementation of a CI/CD pipeline for a Next.js community application. The repository includes Jenkins pipeline definitions, Terraform for Amazon EKS, Kubernetes deployment templates, and examples for application logs and infrastructure monitoring.

[Banding Drammeh Jawara on GitHub](https://github.com/Bandingj) · [Project repository](https://github.com/Bandingj/DevSecOps-Realworld-CICD-Project)

## Repository layout

| Path | Purpose |
| --- | --- |
| [src/](src/) | Next.js application and Firebase client configuration |
| [Jenkinsfile](Jenkinsfile) | Application CI, image publishing, and Kubernetes deployment stages |
| [eks-terraform/](eks-terraform/) | EKS and node group definitions |
| [deploy-configs/](deploy-configs/) | Test and production deployments, services, and ingress |
| [installations.sh](installations.sh) | Jenkins host bootstrap script and EC2 User Data source |
| [efk-stack/](efk-stack/) | Elasticsearch, Fluentd, and Kibana manifests |
| [monitoring/](monitoring/) | Prometheus and Grafana configuration |
| [configurations/](configurations/) | Alternate Jenkins and infrastructure examples |

## Local application

Clone the project and create a local environment file:

```sh
git clone https://github.com/Bandingj/DevSecOps-Realworld-CICD-Project.git
cd DevSecOps-Realworld-CICD-Project
cp .env.example .env.local
```

Fill in `.env.local` with the web configuration from your own Firebase project. The app uses Firebase Authentication, Firestore, and Cloud Storage. Configure those services and their security rules for your environment. The `NEXT_PUBLIC_FIREBASE_*` entries are client settings. Put service-account keys and other secrets in your hosting or CI secret store.

```sh
npm ci
npm run dev
```

## Jenkins and EC2 User Data

The Jenkinsfiles check out `main` from [Bandingj/DevSecOps-Realworld-CICD-Project](https://github.com/Bandingj/DevSecOps-Realworld-CICD-Project). For a Jenkins host, review the [User Data script in this repository](installations.sh) before using it. It installs software from the upstream package and tool providers on the instance.

The application pipelines and deployment manifests reference `ghcr.io/bandingj/devsecops-realworld-cicd-project:latest`. Before deploying, configure a Jenkins credential named `GitHub-Container-Registry` with permission to publish that package. If the image is private, configure image-pull credentials for the cluster. Configure the SonarQube project, Kubernetes credentials, and Slack destination in your own Jenkins environment.

The primary Jenkins job installs dependencies, runs code quality and dependency checks, builds the application image, and deploys to the test namespace. It requests approval before applying the production Kubernetes manifests.

The production ingress uses an `example.invalid` placeholder. Set the hostname when you choose where to host the app. Review the cloud account and Terraform state settings before provisioning infrastructure.

## License

The [MIT license](LICENSE) retains the original copyright notice. The repository history records the authors of individual commits.
