import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { QuizComponent } from '../quiz/quiz.component';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  router = inject(Router);
  startQuiz() {
    console.log("Starting quiz...");
    this.router.navigate(['quiz']);
  }

            // Quiz demo data
            quizOptions = [
                { text: 'A: I have went to school', correct: false },
                { text: 'B: I have gone to school', correct: true },
                { text: 'C: I have go to school', correct: false },
                { text: 'D: I have going to school', correct: false }
            ];

            // Problems data
            problems = [
                {
                    title: 'Boring Textbooks',
                    description: 'Endless grammar rules and vocabulary lists that put you to sleep instead of exciting you to learn.',
                    icon: 'fas fa-book',
                    iconColor: 'text-red-600',
                    bgColor: 'bg-red-100'
                },
                {
                    title: 'No Clear Progress',
                    description: 'Hard to see how much you\'ve improved or what areas need more focus in your English journey.',
                    icon: 'fas fa-target',
                    iconColor: 'text-orange-600',
                    bgColor: 'bg-orange-100'
                },
                {
                    title: 'Learning Alone',
                    description: 'No friends to compete with or share your achievements, making the journey feel lonely and demotivating.',
                    icon: 'fas fa-users',
                    iconColor: 'text-yellow-600',
                    bgColor: 'bg-yellow-100'
                }
            ];

            // Features data
            features = [
                {
                    icon: 'fas fa-gamepad',
                    title: 'KBC-Style Gaming',
                    description: 'Experience the thrill of the famous quiz show with lifelines, progressive levels, and exciting sound effects!'
                },
                {
                    icon: 'fas fa-trophy',
                    title: 'Earn Rewards & Badges',
                    description: 'Collect points, unlock achievements, and earn cool badges as you master different English skills.'
                },
                {
                    icon: 'fas fa-chart-bar',
                    title: 'Track Your Progress',
                    description: 'See your improvement in real-time with detailed stats, streaks, and personalized learning insights.'
                },
                {
                    icon: 'fas fa-users',
                    title: 'Challenge Friends',
                    description: 'Compete with classmates, share scores, and climb the leaderboards together!'
                },
                {
                    icon: 'fas fa-brain',
                    title: 'Smart Learning Path',
                    description: 'AI-powered system that adapts to your level and focuses on areas where you need the most practice.'
                },
                {
                    icon: 'fas fa-clock',
                    title: 'Quick 5-Min Sessions',
                    description: 'Perfect for busy students! Learn effectively in bite-sized sessions that fit your schedule.'
                }
            ];

            // Levels data
            levels = [
                { name: 'Beginner', icon: '🌱', questions: '500+', topics: 'Basic Grammar & Vocabulary' },
                { name: 'Intermediate', icon: '🌿', questions: '800+', topics: 'Tenses & Sentence Structure' },
                { name: 'Advanced', icon: '🌳', questions: '1000+', topics: 'Complex Grammar & Idioms' },
                { name: 'Expert', icon: '🏆', questions: '1200+', topics: 'Literature & Advanced Writing' }
            ];

            // Testimonials data
            testimonial = [
                {
                    text: 'I improved my English score by 30% in just 2 months! The quiz format makes learning so addictive.',
                    name: 'Arjun, 12th Grade',
                    initial: 'A',
                    bgColor: 'bg-purple-500'
                },
                {
                    text: 'Finally, English learning that doesn\'t feel like studying! I play during breaks and actually enjoy it.',
                    name: 'Priya, College Student',
                    initial: 'P',
                    bgColor: 'bg-pink-500'
                }
            ];

            // Benefits data
            benefits = [
                'Improve exam scores with targeted practice',
                'Build confidence in speaking and writing',
                'Learn 10+ new words every day',
                'Track your improvement with detailed analytics',
                'Make friends in our learning community',
                'Get ready for competitive exams like IELTS, TOEFL'
            ];

            // Pricing plans data
            pricingPlans = [
                {
                    name: 'Free Player',
                    price: '₹0',
                    period: 'forever',
                    features: ['5 quizzes per day', 'Basic progress tracking', 'Community leaderboard', 'Beginner & Intermediate levels'],
                    popular: false,
                    buttonText: 'Start Free',
                    buttonClass: 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                },
                {
                    name: 'Pro Learner',
                    price: '₹199',
                    period: 'per month',
                    features: ['Unlimited quizzes', 'All difficulty levels', 'Detailed analytics', 'Custom study plans', 'Priority support', 'Ad-free experience'],
                    popular: true,
                    buttonText: 'Go Pro',
                    buttonClass: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                },
                {
                    name: 'Champion',
                    price: '₹1,999',
                    period: 'per year',
                    features: ['Everything in Pro', 'Exclusive masterclass access', '1-on-1 doubt sessions', 'Certificate of completion', 'Early access to new features', 'Save 2 months free!'],
                    popular: false,
                    buttonText: 'Go Champion',
                    buttonClass: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:from-yellow-600 hover:to-orange-600'
                }
            ];

            // Controller methods
            startDemo = function() {
                console.log('Starting demo...');
                // Add your demo logic here
            };

            startFree = function() {
                console.log('Starting free trial...');
                // Add your free trial logic here
            };

            viewLeaderboard = function() {
                console.log('Viewing leaderboard...');
                // Add your leaderboard logic here
            };

            selectOption = function(option :any ) {
                console.log('Selected option:', option);
                // Add your quiz logic here
            };

            startLevel = function(level : any) {
                console.log('Starting level:', level.name);
                // Add your level selection logic here
            };

            selectPlan = function(plan: any) {
                console.log('Selected plan:', plan.name);
                // Add your plan selection logic here
            };

            startPlaying = function() {
                console.log('Start playing now...');
                // Add your start playing logic here
            };

            watchDemo = function() {
                console.log('Watching demo...');
                // Add your demo watch logic here
            };
}
