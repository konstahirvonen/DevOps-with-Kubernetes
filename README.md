# KubernetesSubmissions

## Exercises

<details>
<summary><h3>Chapter 2</h3></summary>

- [1.1](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.1/log_output)
- [1.2](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.2/the_project)
- [1.3](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.3/log_output)
- [1.4](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.4/the_project)
- [1.5](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.5/the_project)
- [1.6](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.6/the_project/backend/manifests)
- [1.7](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.7/log_output)
- [1.8](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.8/the_project/backend)
- [1.9](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.9/ping-pong)
- [1.10](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.10/log_output)
- [1.11](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.11)
- [1.12](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.12/the_project)
- [1.13](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/1.13/the_project)

</details>

<details>
<summary><h3>Chapter 3</h3></summary>

- [2.1](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.1)
- [2.2](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.2/the_project)
- [2.3](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.3)
- [2.4](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.4)
- [2.5](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.5/log_output)
- [2.6](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.6/the_project)
- [2.7](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.7/ping-pong)
- [2.8](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.8/the_project)
- [2.9](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.9/the_project)
- [2.10](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/2.10/the_project)

</details>

<details>
<summary><h3>Chapter 4</h3></summary>

- [3.1](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.1/ping-pong)
- [3.2](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.2)
- [3.3](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.3/gateway)
- [3.4](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.4/gateway)
- [3.5](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.5/the_project)
- [3.6](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.6)
- [3.7](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.7)
- [3.8](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.8/.github/workflows)
- [3.9](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.9)
- [3.10](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.10/the_project)
- [3.11](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.11/the_project)
- [3.12](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/3.12)

### DBaaS vs DIY

### DBaaS

**Pros**
- Little maintenance. Google handles minor version updates, OS patching and the underlying hardware
- Build-in automated backups and point in time recovery, restorable from console or with gcloud
- High availability with automatic failover is a configuration option
- Data lives outside the cluster so deleting the GKE cluster does not delete the database

**Cons**
- More expensive. You pay for a separate instance and its storage
- More initial setup. Enabling APIs, creating the instance, configuring networking
- Less control over configuration and extensions

### DIY

**Pros**
- Easy to start. Statefulset, service and a secret
- Cheaper for small projects
- Full control over version, configuration and extensions
- Portable. Same manifests work locally (k3d) with minor changes

**Cons**
- You are responsible for updates, monitoring, tuning and recovery
- Backups must be set up yourself
- Restoring is manual and should be tested regularly
- Deleting the namespace or cluster can delete the data

### Logs

![Logs](images/logs.png)

</details>

<details>
<summary><h3>Chapter 5</h3></summary>

- [4.1](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/4.1/exercises)
- [4.2](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/4.2/the_project)
- [4.3](https://github.com/konstahirvonen/DevOps-with-Kubernetes/tree/4.3)


### 4.3
Query: sum(kube_pod_info{namespace="monitoring", created_by_kind="StatefulSet"})

</details>