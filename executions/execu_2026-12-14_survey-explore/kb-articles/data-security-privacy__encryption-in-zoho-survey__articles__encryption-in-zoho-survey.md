# Encryption in Zoho Survey

Encryption is primarily used to safeguard the contents of a message so that only the intended recipient can read it. This is done by replacing the contents with unrecognizable data, which can only be understood by the intended recipient. This is how encryption became a method to protect data from those who might want to steal it.  
Encryption can be used in two situations.  

1. Encryption in Transit  
2. Encryption at Rest (EAR)

### Encryption in Transit

This refers to the data that is encrypted when it is in transit --- including from your browser to the web server and other third parties via integrations. Encrypting data in transit protects your data from man-in-the-middle attacks.   
[Learn more about Encryption in Transit](https://www.zoho.com/encryption.html#transit)

### Encryption at Rest

This refers to the data that is encrypted when it is stored (not moving) --- either on a disc, in a database, or in some other form of media. In addition to the encryption of data during transit, encryption of data when it is stored in the servers provides an even higher level of security. EAR protects against any possible data leak due to server compromise or unauthorized access.  
Encryption is done at the application layer using the AES-256 algorithm, which is a symmetric encryption algorithm and uses 128-bit blocks and 256-bit keys. The key used to convert the data from plain text to cypher text is called Data Encryption Key (DEK). The DEK is further encrypted using the KEK (Key Encryption Key), providing yet another layer of security. The keys are generated and maintained by our in-house Key Management Service (KMS).  
[Learn more about our KMS](https://www.zoho.com/encryption.html#kms)  

### What data do we encrypt in Zoho Survey?

Zoho Survey encrypts the following data at rest:  

1. [Custom fields](https://help.zoho.com/portal/en/kb/survey/data-privacy/custom-field-encryption/articles/custom-field-encryption#To_encrypt_a_field_in_a_question) (in all the open-ended questions) that may possibly contain any PII (Personally Identifiable Info) or other sensitive information  
2. [Custom variables](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/custom-variables/articles/custom-variables#To_add_a_custom_variable_in_your_survey) in [Custom Field Encryption](https://help.zoho.com/portal/en/kb/survey/data-privacy/custom-field-encryption/articles/custom-field-encryption)  
3. Any files the respondents have uploaded  
4. Email addresses provided in the Share feature

### Full-disk Encryption

In addition to the application-layer encryption, full-disk encryption is available in our India (IN), Australia (AU), and Japan (JP) data centres.   
[Learn more about full-disk encryption](https://www.zoho.com/encryption.html#full-disk)  
[Read our Encryption whitepaper here](https://www.zoho.com/encryption.html)

