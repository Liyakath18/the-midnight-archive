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

## Architecture Diagram

![The Midnight Archive Homepage](screenshots/AWS-architecture.png)

## Deployment Journey

The website was developed locally and then deployed using Amazon S3 and Amazon CloudFront, with Origin Access Control (OAC) configured to establish secure access between the two services.

### 1. Website Development and Local Testing
- Developed the website using HTML, CSS, and JavaScript in Visual Studio Code. Used the VS Code Live Server extension to preview and test the website locally. Verified the website's layout, navigation, and functionality before preparing it for AWS deployment.

![The Midnight Archive Homepage](screenshots/vscode.png)

### 2. Create an Amazon S3 Bucket and Upload Website Files
- Opened the Amazon S3 console through the AWS Management Console. Created a new S3 bucket named 'the-midnight-archive'. Uploaded the website files, including HTML, CSS, JavaScript, and image assets, to the S3 bucket.

 ![The Midnight Archive Homepage](screenshots/s3-bucket.png)

### 3. Enable Static Website Hosting
- Enabled static website hosting in the S3 bucket. Kept Block Public Access enabled to prevent direct public access to the bucket.
![The Midnight Archive Homepage](screenshots/s3-static-website-hosting.png)


### 4. Set Up Amazon CloudFront and Secure S3 Access using OAC
- Created an Amazon CloudFront distribution to deliver the website content. Selected the S3 bucket as the source from which CloudFront would retrieve the website files. Configured Origin Access Control (OAC) to allow CloudFront to securely access the private S3 bucket. 
![The Midnight Archive Homepage](screenshots/cdn-distribution.png)


### 5. Testing the Website
- Accessed the website using the CloudFront distribution URL. Verified that the website loaded successfully over HTTPS. Checked that the website content could be delivered through CloudFront while the S3 bucket remained private.

### Home page
- The homepage introduces **The Midnight Archive**, featuring a welcome section and a brief introduction to the world of books.

![The Midnight Archive Homepage](screenshots/preview.png)

- Scrolling down reveals the available book genres, allowing visitors to browse and select a category based on their interests.

![Explore Book Genres](screenshots/preview-3.png)

- Selecting a genre takes visitors to a dedicated page showcasing books belonging to that category, making it easier to discover new reads.

![Genre Collection](screenshots/preview-4.png)

- Selecting a book opens its dedicated details page, providing information such as the book title, author, contents and what readers can expect from it.

![Book Details](screenshots/preview-last.png)
<br>

### Website Demo

A short walkthrough showcasing the website's layout, navigation, and functionality.

[▶ Watch The Midnight Archive Demo PC](screenshots/midnight-archive-demo-pc.mp4)

[▶ Watch The Midnight Archive Demo mobile](screenshots/midnight-archive-demo-mobile.mp4)

### 6. AWS Resource Cleanup
As a beginner, understanding how to clean up AWS resources after completing a project is just as important as setting them up. To avoid unnecessary ongoing charges, I:

- Disabled and deleted the CloudFront distribution after successfully testing the website.
- Deleted the Origin Access Control (OAC) configuration once it was no longer associated with a distribution.
- Removed all objects stored in the S3 bucket.
- Deleted the S3 bucket to ensure no unnecessary storage or service charges would continue to accrue.

**Note:** All AWS resources created for this project were removed after testing to prevent unwanted costs.

## Key Learnings

- Gained hands-on experience with Amazon S3 for static website asset storage.
- Learned to configure Amazon CloudFront for CDN-based content delivery.
- Understood Origin Access Control (OAC) and secure communication between CloudFront and private S3 buckets.
- Learned how bucket policies control access to AWS resources.
- Gained practical understanding of HTTPS delivery, caching and cloud infrastructure architecture.

## Project Outcome

Successfully designed and deployed **The Midnight Archive**, a static book discovery website hosted using AWS services.

The project demonstrates practical implementation of secure static website hosting using Amazon S3, Amazon CloudFront and Origin Access Control (OAC), with HTTPS content delivery and private origin storage.
