# Set up Hash Algorithm for the Collector

## Overview

Hashing helps ensure the security and integrity of your survey by preventing unauthorized access and enhancing data confidentiality. They protect your surveys by encrypting survey links with unique codes. They add an extra layer of security, making it difficult for anyone to tamper with or forge the survey links, making your surveys secure and reliable.  

### Availability:

Hash URL feature is accessible to all paid plan users.  
Safeguarding Survey Data with Hash URLs!  

### Use Cases

**Education/Recruitment:**In educational institutions or job recruitment processes, tests and online interviews are conducted to assess candidates' knowledge and skills. It ensures that only the invited candidates can access the assessment materials or interview questions, reducing the risk of cheating or unauthorized access. It helps maintain fairness and reliability in the evaluation process.  
**Banks**: By implementing hash URLs in surveys, banks can protect the confidentiality of customer data. Only customers with the right hash value (secret code) can access and provide feedback, ensuring that sensitive information remains secure.  
**Healthcare**: By using hash URLs in surveys, healthcare providers can maintain the privacy and security of patient responses. Only patients with the right hash value can access the survey, ensuring that their personal health information remains confidential.  
**Airlines** : By incorporating hash URLs into surveys, airlines can ensure that only their actual passengers can provide feedback. This prevents unauthorized individuals from accessing the survey and submitting false or misleading responses.  

### How to add Hash Algorithm

**To set up Hash URL for your survey:**   

1. Click the **Setup** icon in the user info widget at the top right corner.  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f72bab48ff65d2aa674646c1e69a51f0b53530f2e0f954c79500321c5c3c1ce2adcdadba0de64cd816c9bda36c89dab430?inline=true)

1. Click **Manage Portal.**   

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f7732b9489869ea6c990368b1578cde3e07c603348f7cd8a0f2593a4c959b5156b85f5be6a7c535975ce62935ac00bc3da?inline=true)

1. Under the Portal Setup section, click the **Hash Algorithm** tab. You will be redirected to the Create Algorithm dialog box. Only portal admins will be able to access this.  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f705ce1b5031fcfaf32f806dd9bcc18fbb41424d092b0165670199a3ad7f628d802521b56f9e2a720d207cf1b3e313752c?inline=true)  

1. Enter the Hash name, choose the algorithm type (HMAC-SHA1, HMAC-SHA256, HMAC-SHA512) based on your requirement.  
2. Enter the password under the Secret Key tab.  
3. Click **Save** to create the Hash algorithm. You can add unlimited Hash algorithms for your survey portal account  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f759c94da73518f3bd062f39dd789640591458d52fe427a99c78d000eba181341b99ecc6814bb82cb7fdecc7747b019e92?inline=true)  
Note :  
Zoho Survey generates hashed data output only in the hexadecimal format.  
HMAC-SHA1, HMAC-SHA256, HMAC-SHA512 are hash algorithms that produce fixed-size hash values (160-bit, 256-bit, and 512-bit respectively) used for various security applications.  
Note:  
If a survey URL contains "+" in it, then "+" should be replaced with"%2B".  
For example, consider a hash URL has to generated for "/zs/onCiMQ?name=catherine+1@zylker.com". However, the URL that should be shared with the end user with the hash value should be: https://survey.zohopublic.com/zs/onCiMQname=catherine%2B1@zylker.com\&hash=84be407f6cbd0cf5cf026d8058e2a721855007577003426b8ab80ad7c80a36cc0dcac4390b6c613860723bde1d5694190e483f967417787c46a868b966e43c86  
**To edit the Hash Algorithms:**   

1. Click the **Setup** icon in the user info widget at the top right corner.  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f79697256132d508a062d5b537c8b2c2c6b56c1200d335a4776f9b2b950e2d24ebec0c7f50af543dd161e6feed29db9b6e?inline=true)

1. Click **Manage Portal** .  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f7b7528316dcb85c73e91b98cf6b7b8cba0d76f8e5afe02820fb89143245c4326b613da262215ac4212b5c00acbde46a09?inline=true)

1. Under the Portal Setup section, click the **Hash Algorithm** tab  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f74e881eb2ee8ee457bf1efb87dd5b6d8ad82a9498266070f104f7dcf27667ec29a7b1e9356b19c530fc1b85fc2619a7b2?inline=true)  

1. Hover above the respective Hash and click the **Edit** icon (pencil icon) to modify the Hash algorithm.  
   You can modify the Hash name and secret key, choose the algorithm type (HMAC-SHA1, HMAC-SHA256, HMAC-SHA512) based on your requirement.
2. Click **Save** .  

**To delete the Hash Algorithms:**   

1. Click the **Setup** icon in the user info widget at the top right corner.  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f7506952e39dd736fb1f95b4826c39713be5de3c00bb1158b78b32723ca8db9d0cd09c7d7830e92ab93bfb783de627888e?inline=true)

1. Click**Manage Portal** .  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f7256f56b7f35173dcf1b57b3af8223a8b80592745513ad4b23312d156cd26bf858679618664b32250dd1b45924fe3f924?inline=true)

1. Under the Portal Setup section, click the **Hash Algorithm** button.  

![](https://desk.zoho.in/galleryDocuments/edbsnac8aeae53408b70b1b6e824980da18f717e30f9fd2fd12698442e9755c49f7f389cbc730a29a097bcfd8517b51641379e248774fa724a616db5021a510985f7e?inline=true)  

1. Hover above the respective **Hash** and click on the **edit** icon (pencil icon) to modify the Hash algorithm.  
   You can modify the Hash name and secret key, choose the algorithm type (HMAC-SHA1, HMAC-SHA256, HMAC-SHA512) based on your requirement.
2. Click **Yes** to delete it.  

**Enable hash URLS for your survey(Invites by Other Services)**   
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note: Hash URLs can be enabled only for Invites by Other Services collectors.

1. Go to the **Publish** tab.  
2. Click **Add New Collector** .  
3. Under Invites by Other Services, click **Create** .  
4. Click **Continue** .  
5. Select a distribution service for your survey. Below is the list of distribution services supported by Zoho Survey.

![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a749adccfb7b1e09fabda7eedc8cde3727e8bde413494e94eb513d7ac8fdb8c906283352e8c382deae3a5a13677c6b3322?inline=true)  
1. In the Hashing(Prevent tampering) section, click **Configure**.  
![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a7e4471d7dffd54ef0e589e6b81baef667053c62c888646884ce43e7fe169ff6931f15369cc254e3eaaed8725c8be9bedc?inline=true)  

1. Select **Hash Algorithms** from those created in Portal setup.   

![](https://desk.zoho.in/galleryDocuments/edbsnef035d0ab2151d5a2d91d37445f035a73c76e15dbab35486a9a8b7e64b5bd1fb44fd6eb134407824d89a95074826a324bf3f67ac39ebebc87bb26941aff8dc7f?inline=true)  

1. Enter the Parameter value to be hashed.  
2. Click **Create Collector** .

