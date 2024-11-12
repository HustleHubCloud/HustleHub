[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/DIHvCS29)

# HustleHub
## Project Description: 
HustleHub application is a digital platform where clients can post their projects, detailing required skills, timelines, and budgets. Freelancers then browse these listings and communicate with client  to showcase their qualifications for consideration , then freelancers are selected by clients to work on their project. Following project completion, clients  will review and provide feedback to the freelancer.By offering tools for handling contracts and payments, the platform facilitates collaboration.

## Team Name: DevMates
## Team Members:
1) Divya Prakash: prakash.di@northeastern.edu
2) Priyanka  Basavaraj Bhadrappanavar: bhadrappanavar.p@northeastern.edu
3) Shivani Sugurushetty: sugurushetty.s@northeastern.edu
4) Shriya Pratapwar: pratapwar.s@northeastern.edu
 
## Object Model for the HustelHub using Domain Driven Design

```mermaid

---
title: HustelHub Domain Model
---

classDiagram
    class User {
        +userId: String
        +fullname: String
        +email: String
        +password: String
        +role: String  %% client, freelancer, admin
        +createdAt: Date
        +lastLogin: Date
        +login(email: String,password: String)
        +signUp(name: String, email: String,password: String, role:String)
    }

    class Client {
        +postProject(description: String, budget: Float, daysToComplete: Int)
        +selectFreelancer(freelancerId: String)
        +reviewFreelancer(freelancerId: String, rating: Int, comments: String)
        +createContract(contractId: String)  %% Client seals the contract
        +makePayment(paymentId: String)    %% Client makes payment
        +viewProfile(freelancerId: String)
    }

    class Freelancer {
        +submitBid(projectId: String, bidAmount: Float, daysToComplete: Int)
        +createProfile(description: String, skills: List, noofDaysToComplete:Int , price:Float, previousCompanies: List, portfolio: String)
        +updateProfile(description: String, skills: List, noofDaysToComplete:Int , price:Float,  previousCompanies: List, portfolio: String)
        +completeProject(projectId: String)
        +viewClientProfile(clientId: String)
    }

    class FreelancerProfile {
        +profileId: String
        +freelancerId: String
        +description: String
        +skills: List<String>
        +category: String  %% e.g., Web Development, Graphic Design, etc.
        +pricing: Float 
        +noofDaysToComplete : int
        +previousCompanies: List<String>
        +rating: Float  %% Average rating based on previous reviews
        +reviews: List<Review>  %% Reviews associated with this profile
        +portfolio: String  %% URL to portfolio or work samples
    }

    class ClientProfile {
        +profileId: String
        +clientId: String
        +about: String
        +location: String
        +company: String
        +projectsPosted: Int
        +projectsCompleted: Int
        +averageRating: Float
        +paymentVerified: Boolean
        +preferredCategories: List
        +averageProjectBudget: Float
    }



    class Admin {
        +viewReports()
        +downloadReports()
        +viewProject(projectId: String)
        +viewFreelancerProfile(freelancerId: String)
        +viewClientProfile(clientId: String)
    }

    class Guest {
        +viewFreelancerProfile(freelancerId: String)
    }

    class Project {
        +projectId: String
        +title: String
        +description: String
        +budget: Float
        +daysToComplete: Int
        +status: String  %% open, hiring, in-progress, completed, cancelled
        +postedAt: Date
        +deadline: Date
        +clientId: String
        +hiredFreelancerId: String
        +tags: List<String>  %% for skills required
        +category: String
        +currentBidCount: Int
        +minimumBid: Float
        +averageBid: Float
        +openForBids()
        +hireFreelancer(freelancerId: String)
        +startProject()
        +completeProject()
        +cancelProject(reason: String)
        +updateBudget(newBudget: Float)
        +updateDeadline(newDeadline: Date)
    }

    class Bid {
        +bidId: String
        +projectId: String
        +freelancerId: String
        +bidAmount: Float
        +daysToComplete: Int
        +status: String  %% accepted, pending, rejected
    }

    class Review {
        +reviewId: String
        +rating: Int
        +comments: String
        +postedAt: Date
        +freelancerId: String
        +clientId: String
    }

    class Contract {
        +contractId: String
        +freelancerId: String
        +projectId: String
        +clientId: String
        +terms: String
        +paymentAmount: Float
        +status: String  %% active, completed, cancelled
        +createdAt: Date
        +creatContract()
    }

    class Payment {
        +paymentId: String
        +amount: Float
        +status: String  %% pending, completed
        +paidAt: Date
        +makePayment()
    }

    %% Relationships

    %% Inheritance: User <|-- Client, Freelancer, Admin
    %% Composition: Client *-- ClientProfile, Freelancer *-- FreelancerProfile
    %% Aggregation: Freelancer o-- Review, Project o-- Bid
    %% Association: Client --> Contract, Payment --> Contract
    %% Dependency: Project ..> Contract

    User <|-- Client
    User <|-- Freelancer
    User <|-- Admin

    Client "1" *-- "1" ClientProfile : has
    Freelancer "1" *-- "1" FreelancerProfile : has

    Client "1" --> "many" Project : posts
    Freelancer "1" o-- "many" Bid : submits
    Client "1" -- "many" Review : writes
    Freelancer "1" o-- "many" Review : has

    Client "1" --> "many" Contract : initiates
    Freelancer "1" --> "many" Contract : completes
    Project "1" o-- "many" Bid : has
    Project "1" ..> Contract : links to
    Payment "1" --> "1" Contract : linked to
    Bid "many" -- "1" Project : belongs to
    Review "many" -- "1" Freelancer : reviews


```