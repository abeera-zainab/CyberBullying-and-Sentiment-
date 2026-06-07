# Cyberbullying Detection Notebook Demo Script - Roman Urdu

Use this script while presenting the Google Colab notebook. Tone simple rakhein, aur har section ke baad output ko point out karein.

## Opening

Assalam o Alaikum sir. Mera project **Cyberbullying Detection in Social Media using NLP and Machine Learning** hai. Is project ka main focus notebook hai, jahan hum raw social media text ko clean karte hain, numerical features mein convert karte hain, multiple ML models train karte hain, imbalance-aware evaluation karte hain, aur Roman Urdu/code-switched examples par robustness test bhi perform karte hain.

Backend aur frontend sirf bonus hain. Main demo mein primarily Colab notebook ki functionality explain karunga.

## Cell 1 - Project Title and Overview

Sir, first cell mein project ka title aur overview diya gaya hai. Yahan hum problem define kar rahe hain: online social media comments mein cyberbullying detect karna. Input ek text comment hota hai, aur output binary class hoti hai:

- `0` means non-cyberbullying
- `1` means cyberbullying

Is cell ka purpose audience ko context dena hai ke hum NLP-based classification problem solve kar rahe hain.

## Cell 2 - Install and Import Libraries Explanation

Is markdown cell mein libraries ka purpose explain hai. Hum `pandas` aur `numpy` data handling ke liye use karte hain, `matplotlib` aur `seaborn` visualization ke liye, `nltk` text preprocessing ke liye, aur `scikit-learn` feature engineering, model training, aur evaluation ke liye.

Yahan main explain karunga ke data science project mein pehle dependencies define karna important hota hai because reproducibility zaroori hoti hai.

## Cell 3 - Import Libraries and Download NLTK Resources

Is code cell mein actual imports hain. Yahan hum:

- dataset read karne ke liye `pandas`,
- arrays ke liye `numpy`,
- regex cleaning ke liye `re`,
- plots ke liye `matplotlib` and `seaborn`,
- word cloud ke liye `WordCloud`,
- stopwords and lemmatization ke liye `nltk`,
- vectorization ke liye `CountVectorizer` and `TfidfVectorizer`,
- models ke liye Logistic Regression, Naive Bayes, and Random Forest,
- metrics ke liye accuracy, precision, recall, F1, confusion matrix import karte hain.

NLTK resources download hote hain jese `stopwords`, `wordnet`, aur `punkt`, because preprocessing mein tokenization aur lemmatization chahiye hoti hai.

Demo line: "Sir, yeh setup cell hai. Iske baghair baqi notebook run nahi hogi."

## Cell 4 - Load Local Dataset Explanation

Is markdown cell mein dataset ka structure explain hai. Dataset mein main columns hain:

- `Text`: original social media post
- `oh_label`: target label

Yahan main mention karunga ke data supervised learning ke liye labeled hai, is liye hum classification model train kar sakte hain.

## Cell 5 - Load Dataset Code

Is code cell mein notebook local CSV file search karti hai. Pehle `datasets/raw/cyberbullying_dataset.csv` check hota hai. Agar wo nahi milta to `datasets/raw/archive/kaggle_parsed_dataset.csv` load hota hai.

Phir `pd.read_csv()` se dataset load hota hai, shape print hoti hai, columns show hote hain, aur first few rows display hoti hain.

Demo line: "Sir, yahan se humne raw dataset ko notebook mein load kiya. Abhi data messy form mein hai, is liye pehle EDA aur cleaning hogi."

## Cell 6 - EDA Introduction

Is markdown cell mein EDA ka objective explain hai. EDA ka matlab hai Exploratory Data Analysis. Hum dataset ko model training se pehle samajhte hain:

- missing values hain ya nahi,
- duplicate records kitne hain,
- classes balanced hain ya imbalanced,
- text length distribution kaisi hai,
- common words kya hain.

Demo line: "EDA se hume data ki quality aur modeling challenges ka idea milta hai."

## Cells 7 to 10 - EDA Code and Visualizations

In cells mein dataset info, missing values, duplicate text records, class distribution, aur text length statistics calculate hoti hain.

Important explanation:

- Agar missing values zyada hon to cleaning required hoti.
- Duplicate records model ko bias kar sakte hain.
- Class distribution important hai because cyberbullying datasets usually imbalanced hotay hain.
- Text length features se hume pata chalta hai ke bullying aur non-bullying comments ki length mein koi pattern hai ya nahi.

Plots mein class distribution, text length distribution, aur common words show hote hain.

Demo line: "Sir, yahan humne prove kiya ke dataset directly train karne ke liye enough nahi, pehle cleaning aur imbalance ko samajhna zaroori hai."

## Cell 11 - Data Preprocessing Explanation

Is markdown cell mein preprocessing pipeline explain hai. Social media text noisy hota hai. Is mein URLs, mentions, hashtags, punctuation, numbers, HTML tags, aur inconsistent casing hoti hai.

Humari cleaning pipeline:

- lowercase conversion,
- URL removal,
- HTML cleaning,
- mention removal,
- hashtag cleanup,
- number removal,
- punctuation removal,
- tokenization,
- stopword removal,
- lemmatization.

Demo line: "Sir, ML model text ko directly understand nahi karta, is liye text ko clean aur standardized form mein lana zaroori hai."

## Cell 12 - Preprocessing Function

Is code cell mein `preprocess_text()` function define hota hai.

Function ka flow:

1. Agar input string nahi hai to empty string return karta hai.
2. Text lowercase hota hai.
3. URLs remove hotay hain.
4. HTML entities clean hoti hain.
5. Mentions like `@user` remove hotay hain.
6. Hashtag ka `#` remove hota hai but word keep hota hai.
7. Numbers and punctuation remove hotay hain.
8. Text tokenize hota hai.
9. Stopwords remove hotay hain.
10. Words lemmatize hotay hain.

Then demo tweets par before/after cleaning show hoti hai.

Demo line: "Sir, yeh function notebook ka core preprocessing component hai. Jo cleaning training data par apply hoti hai, wahi new prediction par bhi apply hogi."

## Cell 13 - Apply Cleaning to Dataset

Is code cell mein `df['cleaned_text']` create hota hai. Har original `Text` par preprocessing function apply hota hai.

Phir empty cleaned rows remove hoti hain aur duplicate cleaned rows drop hoti hain. Yeh important hai because agar cleaning ke baad do records same ban jayein, to duplication model ko unfairly influence kar sakti hai.

Demo line: "Sir, yahan raw text se model-ready cleaned text create ho gaya."

## Cell 14 - Feature Engineering Explanation

Is markdown cell mein explain hai ke machine learning model text nahi, numbers leta hai. Is liye text ko numerical vector mein convert karna hota hai.

Notebook two classical NLP methods compare karti hai:

- Bag of Words
- TF-IDF

Demo line: "Feature engineering NLP mein bridge hai raw language aur mathematical model ke beech."

## Cell 15 - Bag of Words and TF-IDF

Is code cell mein `CountVectorizer` aur `TfidfVectorizer` dono use hotay hain.

Bag of Words word frequency count karta hai. TF-IDF word importance calculate karta hai: agar word ek document mein frequent hai but overall corpus mein rare hai, to uski importance zyada hoti hai.

Hum `max_features=5000` use karte hain taake top 5000 useful words/features rakhein aur model over-complex na ho.

Demo line: "Sir, final training ke liye hum TF-IDF use karte hain because text classification mein usually yeh stronger classical representation hoti hai."

## Cell 16 - Train/Test Split Explanation

Is markdown cell mein data leakage prevent karne ka concept explain hai.

Important point: vectorizer ko full dataset par fit nahi karna chahiye. Agar hum full dataset par fit kar dein, to test data ki vocabulary training stage mein leak ho jati hai. Is liye pehle train/test split hota hai, phir vectorizer sirf training text par fit hota hai.

Demo line: "Sir, yeh methodology ka important part hai. Is se evaluation fair rehti hai."

## Cell 17 - Train/Test Split and TF-IDF Fit

Is code cell mein:

- `train_test_split()` use hota hai,
- `test_size=0.20`, yani 80 percent train and 20 percent test,
- `random_state=42` reproducibility ke liye,
- `stratify=df['oh_label']` class ratio maintain karne ke liye.

Phir `TfidfVectorizer` training data par fit hota hai aur train/test dono transform hotay hain.

Demo line: "Sir, ab humare paas `X_train_tfidf` aur `X_test_tfidf` numerical matrices hain jo models ko input milengi."

## Cell 18 - Logistic Regression Explanation

Is markdown cell mein Logistic Regression explain hai. Yeh binary classification ke liye strong baseline hai. TF-IDF jese sparse high-dimensional features par Logistic Regression usually kaafi acha perform karta hai.

Demo line: "Sir, Logistic Regression simple hai but NLP text classification mein surprisingly strong baseline hota hai."

## Cell 19 - Train Logistic Regression

Is code cell mein Logistic Regression model train hota hai. Then test set par predictions hoti hain. Accuracy, precision, recall, F1 score, confusion matrix, aur classification report calculate hoti hai.

Demo line: "Yahan hum dekhte hain ke model bullying class ko kitna accurately identify kar raha hai. Sirf accuracy nahi, recall aur F1 bhi important hain."

## Cell 20 - Naive Bayes Explanation

Is markdown cell mein Multinomial Naive Bayes explain hai. Yeh probabilistic classifier hai jo text classification mein common baseline hai. Iska assumption hota hai ke words independently contribute karte hain.

Demo line: "Naive Bayes fast hai aur text data par useful hai, lekin context aur word relation ignore karta hai."

## Cell 21 - Train Naive Bayes

Is code cell mein `MultinomialNB` train hota hai. Same metrics calculate hoti hain: accuracy, precision, recall, F1, confusion matrix, classification report.

Demo line: "Sir, fair comparison ke liye har model same train/test split aur same TF-IDF features use kar raha hai."

## Cell 22 - Random Forest Explanation

Is markdown cell mein Random Forest explain hai. Yeh ensemble model hai jo multiple decision trees combine karta hai. It can capture non-linear patterns, but sparse TF-IDF data par kabhi kabhi overfit ya conservative bhi ho sakta hai.

Demo line: "Random Forest powerful hai, lekin text ke sparse vectors par linear models kabhi kabhi is se better hote hain."

## Cell 23 - Train Random Forest

Is code cell mein Random Forest train hota hai. `n_estimators=100` ka matlab 100 trees, aur `n_jobs=-1` all CPU cores use karne ke liye.

Metrics calculate hoti hain aur confusion matrix save hoti hai.

Demo line: "Is model ka result hume batata hai ke ensemble method cyberbullying class ko kis level tak catch kar pa raha hai."

## Cell 24 - Model Comparison Explanation

Is markdown cell mein comparison ka purpose hai. Hum teen models ko same metrics par compare karte hain. Yahan original notebook F1 score par best model choose karti hai.

Demo line: "Comparison se hume pata chalta hai ke kaunsa model best tradeoff de raha hai."

## Cell 25 - Model Comparison Table

Is code cell mein `model_metrics` DataFrame banta hai with model name, accuracy, precision, recall, F1 score.

Best model F1 score ke basis par choose hota hai.

Demo line: "Sir, yahan model selection data-driven hai. Hum assumption se nahi, held-out test metrics se best model select kar rahe hain."

## Cell 26 - Initial Model Interpretation

Is cell mein notebook explain karti hai ke best model kyun perform kar sakta hai. Updated interpretation mein yeh bhi mention hai ke final upgraded section accuracy ke bajaye macro-F1, cyberbullying recall, PR-AUC aur threshold behavior ko zyada importance degi.

Demo line: "Yeh section viva ke liye reasoning provide karta hai, lekin final decision upgraded imbalance-aware evaluation mein confirm hota hai."

## Cell 27 - Visualizations and Insights Explanation

Is markdown cell mein visualizations ka purpose explain hai. Visuals sirf decoration nahi hotay; wo model behavior aur dataset patterns ko understandable banate hain.

## Cell 28 - Confusion Matrix Visualizations

Is code cell mein Logistic Regression, Naive Bayes, aur Random Forest ke confusion matrices save hotay hain.

Confusion matrix mein:

- True Negative: non-bullying correctly predicted
- False Positive: harmless comment bullying predict hua
- False Negative: actual bullying miss ho gaya
- True Positive: bullying correctly detected

Demo line: "Cyberbullying detection mein False Negative dangerous hai because actual bullying miss ho jati hai."

## Cell 29 - Model Metrics Bar Plot

Is cell mein model comparison chart banta hai. Accuracy, precision, recall, F1 visually compare hotay hain.

Demo line: "Chart se instantly clear hota hai ke model kis metric par strong ya weak hai."

## Cell 30 - Word Cloud

Is cell mein bullying class ke cleaned text se word cloud banta hai. Is se common abusive or bullying-related terms visually show hotay hain.

Demo line: "Word cloud EDA ka visual summary hai. Yeh model ka proof nahi, but data understanding mein help karta hai."

## Cell 31 - Predict on New Tweets Explanation

Is markdown cell mein prediction function ka purpose explain hai. Is se notebook reusable ban jati hai because hum new text input de kar prediction le sakte hain.

## Cell 32 - `predict_tweet()` Function

Is code cell mein best model select hota hai aur `predict_tweet()` function define hota hai.

Function flow:

1. Raw text input leta hai.
2. Same preprocessing apply karta hai.
3. TF-IDF vectorizer se transform karta hai.
4. Best classifier se prediction leta hai.
5. Probability ko confidence score ki tarah show karta hai.

Sample tweets test hotay hain.

Demo line: "Sir, yahan hum end-to-end ML pipeline demonstrate kar rahe hain: raw text se final prediction tak."

## Cell 33 - Sentiment Analysis Explanation

Is markdown cell mein VADER sentiment analysis explain hai. Cyberbullying detection aur sentiment same cheez nahi. Sentiment positive/neutral/negative mood batata hai, while cyberbullying model harmful behavior classify karta hai.

Demo line: "Sentiment analysis extra interpretability layer hai, main classifier cyberbullying detection hai."

## Cell 34 - VADER Sentiment Code

Is code cell mein `SentimentIntensityAnalyzer` use hota hai. Compound score ke basis par sentiment label assign hota hai:

- compound >= 0.05: Positive
- compound <= -0.05: Negative
- otherwise Neutral

Then dataset par sentiment distribution chart save hota hai.

Demo line: "Sir, yeh lightweight social-media sentiment tool hai, but final bullying decision ML classifier karta hai."

## Cell 35 - ML Concept Glossary

Is markdown cell mein viva ke liye important terms explain hain: NLP, tokenization, stopwords, lemmatization, TF-IDF, precision, recall, F1, Logistic Regression, Naive Bayes, Random Forest.

Demo line: "Yeh glossary mujhe viva mein concepts clearly explain karne mein help karegi."

## Cell 36 - Model Serialization Explanation

Is markdown cell mein explain hai ke trained model aur vectorizer save karna zaroori hai. Agar model save ho jaye to har baar retraining ki zaroorat nahi hoti.

## Cell 37 - Export Model and Metrics

Is code cell mein:

- best model `.pkl` file mein save hota hai,
- TF-IDF vectorizer save hota hai,
- label encoder save hota hai,
- evaluation results CSV save hoti hai,
- metrics JSON aur dataset stats JSON export hotay hain.

Demo line: "Sir, yeh reproducibility aur deployment ke liye important hai. Backend/frontend optional hain, but ye artifacts unko support karte hain."

## Cell 38 - Strong Lab+ Upgrade Introduction

Yahan se upgraded data science contribution start hoti hai. Is section ka purpose project ko ordinary classification notebook se stronger lab project banana hai.

Focus:

- imbalance-aware metrics,
- dummy baseline,
- balanced models,
- PR/ROC curves,
- threshold tuning,
- optional DistilBERT,
- Roman Urdu/code-switched robustness test.

Demo line: "Sir, yeh mera main improvement section hai."

## Cell 39 - Class Imbalance and Metric Strategy Explanation

Is markdown cell mein explain hai ke accuracy misleading ho sakti hai. Agar non-bullying class zyada ho, model majority class predict karke bhi good accuracy show kar sakta hai.

Is liye hum macro-F1, cyberbullying recall, PR-AUC, ROC-AUC, and per-class scores use karte hain.

Demo line: "Sir, abuse detection mein minority class ko miss karna zyada serious issue hai."

## Cells 40 and 41 - Imbalance Metrics Helper Functions

Cell 40 class balance display karta hai. Cell 41 helper functions define karta hai:

- `get_positive_scores()` probability ya score return karta hai.
- `evaluate_classifier()` multiple metrics calculate karta hai.
- `display_metric_table()` clean comparison table display karta hai.

Demo line: "In helper functions se har model same evaluation protocol se judge hota hai."

## Cell 42 - Baseline Models with Stronger Evaluation Explanation

Is markdown cell mein dummy classifier ka purpose explain hai. Dummy classifier always majority class predict karta hai. Agar uski accuracy high ho lekin bullying recall zero ho, to yeh prove karta hai ke accuracy alone weak metric hai.

## Cell 43 - Dummy Baseline and Original Models Re-evaluation

Is code cell mein majority dummy, Logistic Regression, Naive Bayes, and Random Forest stronger metrics ke saath evaluate hotay hain.

Demo line: "Sir, yeh cell directly show karta hai ke real success metric cyberbullying recall/F1 and macro-F1 honi chahiye."

## Cell 44 - Imbalance-Aware Models Explanation

Is markdown cell mein imbalance handling explain hai:

- `class_weight='balanced'` minority class ko more importance deta hai.
- `ComplementNB` imbalance-aware Naive Bayes variant hai.
- SMOTE optional hai because sparse TF-IDF par memory-heavy and sometimes unrealistic ho sakta hai.

## Cell 45 - Train Imbalance-Aware Models

Is code cell mein:

- balanced Logistic Regression train hota hai,
- Complement Naive Bayes train hota hai,
- balanced Random Forest train hota hai,
- optional SMOTE experiment try hota hai if package available.

Best classical model macro-F1 and cyberbullying F1 ke basis par select hota hai.

Demo line: "Sir, yahan project mature ban raha hai because hum class imbalance ko directly handle kar rahe hain."

## Cell 46 - PR Curves and Threshold Tuning Explanation

Is markdown cell mein threshold concept explain hai. Default threshold 0.5 hota hai, lekin moderation tasks mein hum threshold lower karke recall improve kar sakte hain.

Demo line: "Agar priority bullying miss na karna ho, to threshold tune karna useful hai."

## Cell 47 - PR and ROC Curves

Is code cell mein probability-based models ke PR curves aur ROC curves plot hotay hain.

PR curve cyberbullying detection ke liye especially useful hai because imbalanced dataset mein precision-recall tradeoff better show hota hai.

Output files:

- `outputs/pr_curves.png`
- `outputs/roc_curves.png`

## Cell 48 - Threshold Tradeoff

Is code cell mein selected best model ke liye thresholds evaluate hotay hain. Precision, recall, and F1 threshold ke against plot hotay hain.

Best threshold F1 ke basis par choose hota hai.

Output:

- `outputs/threshold_tradeoff.png`

Demo line: "Sir, yahan hum model ko sirf train nahi kar rahe, balkay decision boundary ko real-world cost ke hisaab se analyze kar rahe hain."

## Cell 49 - Transformer Baseline Explanation

Is markdown cell mein DistilBERT optional baseline explain hai. DistilBERT modern NLP transformer model hai jo context understand kar sakta hai. Classical TF-IDF word frequency/importance dekhta hai, lekin transformer sentence context capture karta hai.

Demo line: "Sir, yeh section Colab GPU ke liye optional hai. Agar GPU ho to fine-tuning, warna frozen embeddings fallback."

## Cell 50 - DistilBERT Optional Code

Is code cell mein `RUN_TRANSFORMER_EXPERIMENT = False` by default hai taake normal local execution slow na ho.

Colab mein isko `True` karne par:

- DistilBERT tokenizer load hota hai,
- GPU ho to model fine-tune hota hai,
- no GPU ho to embeddings extract kar ke Logistic Regression train hota hai,
- same metrics calculate hoti hain.

Demo line: "Sir, yeh experiment project ko modern NLP se connect karta hai, but core notebook GPU ke baghair bhi run hoti hai."

## Cell 51 - Roman Urdu / Code-Switched Robustness Explanation

Is markdown cell mein originality explain hai. Most cyberbullying projects English-only hotay hain, but Pakistan mein social media par Roman Urdu aur code-switching common hai.

Research question:

"English-trained cyberbullying model Roman Urdu aur code-switched abuse par kitna robust hai?"

Demo line: "Sir, yeh project ka local contribution hai."

## Cell 52 - Load Roman Urdu Stress-Test Dataset

Is code cell mein `datasets/roman_urdu_stress_test.csv` load hota hai. Required columns validate hotay hain:

- `text`
- `label`
- `language_type`
- `notes`

Then Roman Urdu text par same preprocessing apply hoti hai.

Demo line: "Sir, yeh manually labeled small stress-test set hai, training dataset ka replacement nahi."

## Cell 53 - Evaluate English-Trained Models on Roman Urdu

Is code cell mein English-trained best model, balanced LR, and ComplementNB Roman Urdu/code-switched data par evaluate hotay hain.

Then error analysis banti hai:

- false negatives: actual bullying miss ho gayi,
- false positives: harmless text bullying flag ho gaya.

Errors `outputs/roman_urdu_error_analysis.csv` mein save hotay hain.

Demo line: "Sir, yahan hum model ki limitation honestly show kar rahe hain. Roman Urdu abusive words English vocabulary mein strong signal nahi ban pate."

## Cell 54 - Roman Urdu Adaptation Experiment

Is code cell mein Roman Urdu set ka ek portion training mein add hota hai, aur baqi held-out test par evaluate hota hai.

Purpose yeh show karna hai ke even small local-language labeled data model ko adapt kar sakta hai.

Demo line: "Sir, yeh simple but meaningful research finding hai: local data add karne se model local abuse patterns better learn kar sakta hai."

## Cell 55 - Final Findings and Viva Discussion

Is markdown cell mein final story diya gaya hai:

1. Classical TF-IDF baseline banaya.
2. Accuracy ki limitation show ki.
3. Imbalance-aware metrics and models add kiye.
4. Optional transformer comparison add kiya.
5. Roman Urdu/code-switched robustness test add kiya.

Demo line: "Sir, final contribution yeh hai ke project sirf classifier nahi, balkay evaluation and robustness study bhi hai."

## Cell 56 - Final Artifact Export

Is final code cell mein final model comparison CSV and plot save hotay hain.

Exports:

- `outputs/final_model_comparison.csv`
- `outputs/final_model_comparison.png`
- `outputs/pr_curves.png`
- `outputs/roc_curves.png`
- `outputs/threshold_tradeoff.png`
- `outputs/roman_urdu_error_analysis.csv`
- `saved_models/best_classical_model.pkl`
- `saved_models/cyberbullying_model.pkl`
- `saved_models/tfidf_vectorizer.pkl`

Demo line: "Sir, yeh cell final reproducible outputs generate karta hai. Iske baad model artifacts backend/frontend bonus components mein bhi use ho sakte hain."

## Final Closing

Sir, summary mein, mera project cyberbullying detection ke liye NLP pipeline implement karta hai. Is mein raw social media text clean hota hai, TF-IDF features bante hain, multiple classical models compare hotay hain, aur final evaluation imbalance-aware metrics se hoti hai.

Main improvement yeh hai ke maine sirf accuracy par rely nahi kiya. Maine dummy baseline, macro-F1, cyberbullying recall, PR curves, threshold tuning, imbalance-aware models, optional DistilBERT baseline, aur Roman Urdu/code-switched robustness test add kiya.

Backend aur frontend optional bonus hain, lekin main data science contribution Colab notebook mein hai.

## Short Viva Answers

**Q: Accuracy enough kyun nahi?**  
Sir, cyberbullying datasets imbalanced hotay hain. Agar model majority class predict kare to accuracy high aa sakti hai, lekin bullying miss ho sakti hai. Is liye recall, F1, macro-F1, and PR-AUC important hain.

**Q: TF-IDF kyun use kiya?**  
TF-IDF words ko importance ke hisaab se weight karta hai. Common words ka weight kam aur discriminative words ka weight zyada hota hai.

**Q: Stratified split kyun?**  
Stratified split train aur test dono mein class ratio maintain karta hai, jo imbalanced dataset mein fair evaluation ke liye important hai.

**Q: Roman Urdu test ka purpose kya hai?**  
Purpose yeh show karna hai ke English-trained model local Roman Urdu/code-switched abuse par weak ho sakta hai. Yeh project ko local and original research angle deta hai.

**Q: DistilBERT optional kyun rakha?**  
DistilBERT GPU par better run hota hai. Notebook ka core classical ML pipeline local machine par run ho jata hai, aur transformer section Colab GPU ke liye optional depth baseline hai.
