import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, ExternalLink, Code2 } from "lucide-react";

const codingProfiles = [
  {
    platform: "LeetCode",
    problems: "500+",
    description: "Focused on DSA patterns and algorithmic challenges",
    link: "https://leetcode.com/u/knight_rider01/",
    color: "primary",
  },
  {
    platform: "GeeksForGeeks",
    problems: "500+",
    rating: "1900",
    description: "Comprehensive problem solving across multiple domains",
    link: "https://www.geeksforgeeks.org/user/cfile273z/",
    color: "secondary",
  },
  {
    platform: "CodeChef",
    problems: "450+",
    rating: "1600+",
    description: "Competitive programming and contests",
    link: "https://www.codechef.com/users/sitarama_v",
    color: "accent",
  },
  {
    platform: "HackerRank",
    problems: "800+ Hackos",
    description: "Earned through various coding challenges",
    link: "https://www.hackerrank.com/profile/cfile323",
    color: "primary",
  },
];

const achievements = [
  "Shortlisted for 2nd round in Avishkar, MNNIT: Guessmates (Business Case Study)",
  "Shortlisted for 2nd round in Avishkar, MNNIT: Mathsrush (Mathematics & Aptitude)",
  "Top 10 Student: Currently among the top 10 students of Biotechnology branch",
  "Reached Final Round: Chanakya Neeti - Solved Case Study and Presentation",
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">
          Achievements & Coding Profiles
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        
        {/* Coding Profiles */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {codingProfiles.map((profile, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 bg-${profile.color}/10 rounded-lg`}>
                    <Code2 className={`h-6 w-6 text-${profile.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{profile.platform}</h3>
                    <p className="text-sm text-muted-foreground">{profile.problems} Problems</p>
                  </div>
                </div>
                {profile.rating && (
                  <div className={`px-3 py-1 bg-${profile.color}/10 rounded-full`}>
                    <span className={`text-sm font-bold text-${profile.color}`}>
                      ★ {profile.rating}
                    </span>
                  </div>
                )}
              </div>
              
              <p className="text-muted-foreground mb-4 text-sm">{profile.description}</p>
              
              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-full border-primary text-primary hover:bg-primary/10"
              >
                <a href={profile.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Profile
                </a>
              </Button>
            </Card>
          ))}
        </div>
        
        {/* Other Achievements */}
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Trophy className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold">Notable Achievements</h3>
          </div>
          
          <ul className="space-y-3">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="h-2 w-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">{achievement}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
};

export default Achievements;
