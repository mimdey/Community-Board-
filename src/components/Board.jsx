import Card from './Card'

const Board = () => {

  return (
    <div className="Board">
      <Card title="GitHub Basics" type="workshop" info="Learn commits, branches, and pushing to GitHub." link="https://github.com" />
      <Card title="React Docs" type="resource" info="Official docs for components, props, and hooks." link="https://react.dev" />
      <Card title="Vite Guide" type="resource" info="How Vite projects run + build." link="https://vitejs.dev" />
      <Card title="LeetCode Warmups" type="practice" info="Start with easy problems to build consistency." link="https://leetcode.com" />
      <Card title="Internship Tracker" type="tool" info="Track applications, interviews, and follow-ups." link="https://docs.google.com" />
      <Card title="Mock Interview Practice" type="event" info="Practice behavioral + technical questions." link="https://www.pramp.com" />
      <Card title="AI Study Group" type="event" info="Weekly meetup to review ML concepts." link="https://www.meetup.com" />
      <Card title="Portfolio Checklist" type="tool" info="Checklist to make your projects look professional." link="https://www.notion.so" />
      <Card title="Resume Review Night" type="event" info="Get feedback on your resume before applying." link="https://www.linkedin.com" />
      <Card title="Project Ideas List" type="practice" info="Pick a realistic project to build this week." link="https://devpost.com" />
    </div>
  )
}

export default Board
