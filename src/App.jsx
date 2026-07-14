import React from 'react';
import Card from './components/card';


const App = () => {
  const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhbdEDwvJcwJ8KnJGGZKxNL4ViDlbpLAB9Yi6_Xpi9rAX7r33rVtmiHHet&s=10",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Pakistan"
  },
  {
    id: 2,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSISXBURx3Mqxn-hoH52jFqxJApL2LAit1QzeCAjCK0XA&s=10",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Cloud Engineer (Azure)",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Saudi Arabia"
  },
  {
    id: 3,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4iNqmM4shEfHZg5jdsfmlWsT7HX611MB_JnZCfdrJLdWCaXygpSawnPfb&s=10",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "United States"
  },
  {
    id: 4,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjDZfQFgkOx0fkvr7xATdrEQfiBSLGMSkLX4C6few5AA&s=10",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Canada"
  },
  {
    id: 5,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGARB4PRYKkemGJgn2lUROMMlKLDLTxSgd0SDZ_b_hF-zr5EwsH-I0GcPi&s=10",
    companyName: "Amazon",
    datePosted: "3 weeks ago",
    post: "Backend Node.js Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "United Kingdom"
  },
  {
    id: 6,
    brandLogo: "https://assets.designhill.com/design-blog/wp-content/uploads/2023/12/5.jpg",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "DevOps Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Germany"
  },
  {
    id: 7,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNqQV4fjZ8N16-yjYhA6daM2rP6S8pSnuh6RGXZAsBrQ&s=10",
    companyName: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "United States"
  },
  {
    id: 8,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8C21XQSry7Ed_Tjf0ifU4sAodKd5P-Bunnb3ufAP4ZZkGD1x-6FiTCYs&s=10",
    companyName: "Tesla",
    datePosted: "4 weeks ago",
    post: "Embedded Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hr",
    location: "United Arab Emirates"
  },
  {
    id: 9,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ10sQH1AScUWg4_XnRjrFjbI4L3-1sQzd2MTJhGZ2qsQ&s=10",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Cybersecurity Analyst",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Pakistan"
  },
  {
    id: 10,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu6zD9eF_oqJmEUCbt03sIYo-sSY3f-sf8ZjIyuSd-CwrKfItHEZjmueW5&s=10",
    companyName: "Intel",
    datePosted: "10 weeks ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Saudi Arabia"
  }
];
console.log(jobOpenings);

  return (
    <div className="parent">
      
      {jobOpenings.map (function(elem){

       return <Card  company={elem.companyName} datePosted={elem.datePosted}  post={elem.post}  brandLogo={elem.brandLogo}   pay={elem.pay} tag1={elem.tag1} tag2={elem.tag2} />


      })}
      
    </div>
  );
};

export default App;