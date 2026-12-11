# 🗝️ The Midnight Archive

##  Overview

The Midnight Archive is a book-discovery website where readers can explore different genres, discover books, and find their next read.

Built with HTML, CSS, and JavaScript, the project also served as a hands-on experience to AWS, using Amazon S3 and CloudFront for secure content delivery by keeping the S3 bucket private.


## Objectives

- Build and deploy a static website using fundamental web technologies.
- Explore AWS services and understand their role in website hosting.
- Configure Amazon S3 for private storage of website files.
- Implement Amazon CloudFront with Origin Access Control (OAC).
- Ensure all AWS resources are deleted once the project is completed to avoid unnecessary charges. 
- Gain hands-on experience with cloud deployment, access management, and troubleshooting.

## Website Preview

![The Midnight Archive Homepage](screenshots/preview.png)


## Tools & Services used

**Frontend**
- HTML
- CSS
- JavaScript

**Cloud & Hosting**
- Amazon S3 – Private storage for website files.
- Amazon CloudFront – Content delivery network (CDN).
- Origin Access Control (OAC) – Secure access between CloudFront and the private S3 bucket.


## Deployment Journey

The website was developed locally and then deployed using Amazon S3 and Amazon CloudFront, with Origin Access Control (OAC) configured to establish secure access between the two services.

### 1. Website Development and Local Testing
- Developed the website using HTML, CSS, and JavaScript in Visual Studio Code.
- Organized the project files, including HTML pages, stylesheets, scripts, and image assets.
- Used the VS Code Live Server extension to preview and test the website locally.
- Verified the website's layout, navigation, and functionality before preparing it for AWS deployment.

### 2. Create an Amazon S3 Bucket
- Opened the Amazon S3 console through the AWS Management Console.
- Created a new S3 bucket named 'the-midnight-archive' in the **Asia Pacific (Mumbai) – ap-south-1** region.
- Kept Block Public Access enabled to prevent direct public access to the bucket.

### 3. Upload Website Files and Enable Static Website Hosting
- Uploaded the website files, including HTML, CSS, JavaScript, and image assets, to the S3 bucket.
- Enabled static website hosting in the S3 bucket.
- Configured 'index.html' as the index document.
- Initially tested the website using the S3 website endpoint.

### 4. Create an Amazon CloudFront Distribution
- Opened the Amazon CloudFront console and created a new distribution.
- Selected the S3 bucket as the origin for the distribution.
- Configured CloudFront to use the S3 bucket's REST endpoint as its origin.

### 5. Configure Origin Access Control (OAC)
- Enabled CloudFront access to the private S3 origin using Origin Access Control.
- Configured OAC to sign requests sent from CloudFront to S3.
- Ensured that the S3 bucket policy allowed access from the CloudFront distribution without making the bucket publicly accessible.

### 6. Test the Website
- Accessed the website using the CloudFront distribution URL.
- Verified that the website loaded successfully over HTTPS.
- Checked that the website content could be delivered through CloudFront while the S3 bucket remained private.

### 7. AWS Resource Cleanup
- Disabled and deleted the CloudFront distribution after successfully testing the deployment.
- Deleted the Origin Access Control configuration once it was no longer attached to a distribution.
- Deleted all objects stored in the S3 bucket.
- Deleted the S3 bucket to avoid unnecessary ongoing AWS charges.

**Note:** All AWS resources created for this project were removed after testing to prevent unwanted costs.
