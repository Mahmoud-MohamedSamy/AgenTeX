# White Label

A custom domain allows you to have your brand name on your survey URL's. Essentially, it lets you**White label** and distribute surveys from your sub-domain. For example, if your company is ZylkerCorp, and you're mapping your domain with Zoho Survey, your survey participants can access your survey form at **<https://survey.zylkercorp/zs/>** instead of **<https://survey.zohopublic.com/zs/>**. You could even change the default favicon from Zoho Survey to any that you prefer.  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :   
Users can add multiple custom domains to Zoho Survey. This helps to switch domains based on region and enhance brand identity.  

## Use Cases:

**Brand Segmentation** : If you are an enterprise with a large product line, it would help tremendously if there were separate domains to launch surveys targeted specifically for users in each product line rather than having one domain for the entire range of products.  
**Event specific surveys** : Having a dedicated custom domain to manage your events, conferences, or campaigns related surveys can provide the respondents with a more engaging experience and help in higher completion rates.  
**Geographical segmentation** :  
Companies operating in various regions can utilize localized domains to ensure surveys feel more relevant and inviting to specific audiences.  

## Pre Requisites:

Before adding a custom domain to your surveys, ensure the following prerequisites are fulfilled:  

1. You need to have a domain or subdomain for your company. Make sure that the DNS (Domain Name System) records for your custom domain can be edited in the domain provider's settings.   
2. In your domain provider's DNS records section, add a CNAME (Canonical Name) entry. You can use your domain as an alias for another domain by using a CNAME record.   
3. Sign in to your domain registrar's control panel and access the DNS Management Settings to change the DNS records. If you can't locate DNS Management, look for options such as Advanced Settings or Name Server Management.   
4. Create a CNAME (or Canonical Name) entry from your sub-domain's admin portal. Enter the hostname and point it to survey.cs.zohohost.com.   
5. Use the CNAME record to map your sub domain to the Hostname **survey.cs.zohohost.com** .  

<br />

For example: survey.zylker.com CNAME survey.cs.zohohost.com  

|------------------------|-----------------------------------------------|
| Zoho Survey Public URL | Map your domain or sub domain to the Hostname |
| survey..zohopublic.com | survey.cs.zohohost.com                        |
| survey.zohopublic.eu   | survey.cs.zohohost.eu                         |
| survey.zohopublic.in   | survey.cs.zohohost.in                         |
| survey.zohopublic.au   | survey.cs.zohohost.com.au                     |
| survey.zohopublic.cn   | survey.cs.zohohost.com.cn                     |
| survey.zohopublic.jp   | survey.cs.zohohost.jp                         |
| survey.zohopublic.ca   | survey.cs.zohohost.ca                         |
| survey.zohopublic.sa   | survey.cs.zohohost.sa                         |
| survey.zohopublic.sg   | survey.cs.zohohost.sg                         |
| survey.zohopublic.uk   | survey.cs.zohohost.uk                         |
| survey.zohopublic.ae   | survey.cs.zohohost.ae                         |

<br />

1. Purchasing an SSL certificate is mandatory to make the domain changes live. Contact Zoho Survey Support to purchase the SSL certificate for your sub-domain free of cost.   
2. SSL certificate will be renewed for the CNAME entry pointed during your initial purchase. When the SSL certificate is purchased for your sub-domain, you can try accessing the custom domain link available in the Launch tab of your survey. Remember to make sure your website is live the moment we try to access the survey link.  

|---|
|   |
|   |

## How to add a custom domain:

Follow the steps below to add a custom domain:  

1. Click on your profile icon at the top right corner of Zoho Survey and click on **Manage Portal** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57eb4e6868b1487817d2626baadd9d7de7e1a792bb6da54dcfd19a7ec091aedf6316665b3119befe7fd1024a205bf04cc1?inline=true)  
2. From there, navigate to White Label, and click on **ADD** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e20213764a987f7abb9709ad4d376b05715fc02f04cea8af385dff466f0c2fb88876f4dff3dfb72cd74d4b30ad392a4b?inline=true)  
3. Enter your subdomain in the format **survey.yourdomain.com** in the textbox provided.   
4. Further, if you'd like to customize the favicon of your survey, provide the URL in the Add a favicon textbox. Finally, click**SAVE** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5736873d90d8a81e0cf26ffe1696f7530caf61f5c27cbb08a4c968f5d99bc0b4d0bc616f9ca5d362b1bc6735feda65a650?inline=true)  
5. Similarly, you can add multiple custom domains by clicking on the **+ ADD domain** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57bd63b6b4838d10895eb60cf791e6d0782101e7c2af21b89cf87ca46c1bda56b2ff099b878922ad45cb3c0311f2a51b80?inline=true)  

## Preferred domain

The preferred domain provides you with the option to set the custom domain among the custom domain you've added according to your functionality.For example, if your admin has set a preferred domain at the portal level for enhancing the user experience of respondents, but you wish to change it to a local domain for your department/business unit level convenience or use cases, it can be done.  

### How to set a preferred custom domain:

In Zoho survey, you can set the preferred domain at three levels, namely the portal, department, and survey level.  
Follow the steps below to set the preferred domain at various levels, respectively:  

### How to set a preferred custom domain at the Portal level:

Here's how you can set a preferred domain at the portal level:  

1. Click on your profile icon at the top right corner of Zoho Survey and click on **Manage Portal** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a5f71b45e56526842b20b27f07d739d9e0ec45fae4626be84786492a6936b155ef081e51636a4572b5afce71712ab1c5?inline=true)  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579a9c120e6fba592102753370db18c59a1a97f42e9b09a4966827018582b38f535a9e9863736cb1e933a6a7bcadf6c638?inline=true)  
2. From there, navigate to **White Label** .  
3. Click on "**Mark as Preferred Domain** " to set the preferred domain at the portal level.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57307e5e90d81998dfaff88da29f0880e5f8af7e4118ff715f2a7f321626587d8f2c59d7ec586e516b9f140d0d35cbc1e1?inline=true)  

## How to set a preferred custom domain at Department Level:

Here's how you can set a preferred domain at the department level:  

1. Click on your profile icon at the top right corner of Zoho Survey and click on Manage Portal.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b394fcb1393c775483427a0f3e483b3b2c1dc822cf0712a39daf5ae087e74867cf57d796da0ecfc793de88a876c241bd?inline=true)![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b9554692a3343ef07f486b0c5d273b63215533836f3779f3ffceb5a0166ff3246cd4c2e48e3f32b02092009af5c0b73e?inline=true)  
2. Scroll down and navigate to Department Setup. If there are multiple departments, choose the department where you'd wish to set the preferred domain.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57678fda988ac2fbdbc3cab888d00fa73eb3dbf8815e8e027546150ec4ad9c4c8a363356a21a30570b9d357ecfffc314dd?inline=true)  
3. Then click on the Department Information, and there under the department name, you'll be able to see the Preferred domain field.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5733739b0edeb9feafaaf086d154e90f49ce4183ed9f2e1fde19ee35e8cc66b54392f22455e0497910c8af8b922175e827?inline=true)  
4. Click on **EDIT** , and from the drop-down, choose the domain you wish to set as the preferred domain, and save the changes by clicking **Update** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e6534ecf1671ffab92906aae79f560865736cf09a01e2620fd7edceb962fef5394a1a00db066b98fb01da9d233b92ec7?inline=true)  

### How to set a preferred custom domain at Survey Level:

Here's how you can set a preferred domain at the survey level:  

1. Navigate to the survey in which you wish to set up the preferred domain  
2. Then navigate to **Settings \>Preferences** and find the Default Domain field.  
3. Choose the preferred domain from the dropdown.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578cb1799b0dbf26f4b11160b05156b4f2a3244b624afb8c11ca207b9e6870ae16e899ea698aedbe13b235f533a1182144?inline=true)  
4. Finally, scroll down and click **SAVE** .  

<br />

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note:**   
Users may configure ZohoPublic URL at the department and survey level  

## How to edit a favicon

Follow the steps below to edit a custom domain or its favicon:   

1. Click on your profile icon at the top right corner of Zoho Survey and click on Manage Portal.  
2. Click on the **Edit** icon to make changes to the custom domain name and favicon URL.   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57d69fee52d2c2e229071b945c135bc608c74e642eac8b5546d20276d4d6bb2426182483b3bd514efcc50be656ed802962?inline=true)  
3. Once the edits have been made, click **SAVE** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577ddacb58435d02387e22d326f3a8c7f6ed7b214961cf137220789b569ac69fb154fd26c51b43cb2fedf12f8e2dcf7231?inline=true)  

## Access

The custom domain feature can only be accessed by **Pro** and **Enterprise** Zoho Survey users. In addition, **Multiple custom domain** feature can only be added under the **Enterprise Plan** .  
![Info](https://static.zohocdn.com/zoho-desk-editor/static/images/info.png/)  
Users on the Enterprise plan can add a maximum of 10 subdomains. It enables you to manage surveys across multiple domains from the same account.

## Points to Note:

1. Changes to the DNS system are not immediate; it may take up to 48 hours for the changes to be reflected on the internet.  
2. You can search for DNS propagation checker tools online to perform a DNS propagation lookup for your sub-domain name (Eg:survey.zylker.com) and confirm if the DNS records are fully propagated.  
3. SSL certificates purchased from third-party vendors cannot be installed in Zoho Survey.   

<br />

