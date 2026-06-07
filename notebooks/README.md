`cyber_bullying.ipynb` is the core ML notebook for this project.

- Current location: `notebooks/cyber_bullying.ipynb`

The notebook is responsible for:
- Dataset download to `datasets/raw/`
- Cleaning + processed export to `datasets/processed/`
- Training + evaluation
- Chart export to `outputs/`
- Model export to `saved_models/`

Install the core notebook dependencies with:

```bash
pip install -r notebooks/requirements.txt
```

For the optional DistilBERT/transformer section, install:

```bash
pip install -r notebooks/requirements-transformer.txt
```

