# Kubernetes and Helm

## Useful commands

```bash
az aks get-credentials --resource-group qcr-rg-website-aks-cluster-sc-s --name qcr-aks-cluster-website-sc-s
kubectl get pods -n frontend
kubectl delete namespace frontend

# Apply changes to the cluster
helm upgrade \
  --install frontend-metrics oci://qcracrscs.azurecr.io/helm/qcr-base-chart \
  --version 0.3.0 \
  --values ./helm/values-staging.yaml \
  --namespace frontend \
  --create-namespace

# Force changes
helm upgrade frontend-metrics oci://qcracrscs.azurecr.io/helm/qcr-base-chart \
  --version 0.3.0 \
  --values ./helm/values-staging.yaml \
  --namespace frontend && kubectl rollout restart deployment/frontend-metrics -n frontend

kubectl logs <POD-NAME> -n frontend
kubectl describe pod <POD-NAME> -n frontend
kubectl port-forward service/frontend-metrics 3001:3001 -n frontend
```