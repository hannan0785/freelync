import React, { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import HomeScreen from './src/screens/HomeScreen';
import JobsScreen from './src/screens/JobsScreen';
import JobDetailsScreen from './src/screens/JobDetailsScreen';
import SubmitProposalScreen from './src/screens/SubmitProposalScreen';
import PostJobScreen from './src/screens/PostJobScreen';
import ReviewProposalsScreen from './src/screens/ReviewProposalsScreen';
import ChatListScreen from './src/screens/ChatListScreen';
import ChatScreen from './src/screens/ChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import WorkDeliveryScreen from './src/screens/WorkDeliveryScreen';
import PaymentReleaseScreen from './src/screens/PaymentReleaseScreen';
import RatingScreen from './src/screens/RatingScreen';
import { categories, users as seedUsers, initialJobs, initialProposals, initialMessages } from './src/data/mockData';

function initials(name) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function App() {
  const [route, setRoute] = useState({ name: 'Splash', params: {} });
  const [users, setUsers] = useState(seedUsers);
  const [user, setUser] = useState(null);
  const [draftUser, setDraftUser] = useState(null);
  const [jobs, setJobs] = useState(initialJobs);
  const [proposals, setProposals] = useState(initialProposals);
  const [messages, setMessages] = useState(initialMessages);

  const navigate = (name, params = {}) => setRoute({ name, params });

  const loginAs = role => {
    const demoUser = role === 'client' ? users.find(item => item.role === 'client') : users.find(item => item.email === 'hannan@example.com');
    setUser(demoUser);
    navigate('Home');
  };

  const completeSignup = role => {
    const base = draftUser || { name: 'New User', email: 'new@example.com' };
    const newUser = {
      id: `u${Date.now()}`,
      name: base.name,
      email: base.email,
      phone: base.phone || '',
      role,
      title: role === 'freelancer' ? 'New Freelancer' : 'Client',
      avatar: initials(base.name),
      bio: role === 'freelancer' ? 'New freelancer profile. Add bio, skills and portfolio.' : 'Client account for posting jobs.',
      avgRating: 0,
      completedJobs: 0,
      portfolio: [],
      reviews: []
    };
    setUsers(prev => [newUser, ...prev]);
    setUser(newUser);
    navigate('Home');
  };

  const submitProposal = proposal => {
    const exists = proposals.find(item => item.jobId === proposal.jobId && item.freelancerId === proposal.freelancerId);
    if (exists) return;
    const newProposal = {
      ...proposal,
      id: `p${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setProposals(prev => [newProposal, ...prev]);
    const job = jobs.find(item => item.id === proposal.jobId);
    if (job) {
      setMessages(prev => [
        ...prev,
        {
          id: `m${Date.now()}`,
          senderId: proposal.freelancerId,
          receiverId: job.clientId,
          jobId: job.id,
          content: `I submitted a proposal for ${job.title}.`,
          read: false,
          createdAt: 'Now'
        }
      ]);
    }
  };

  const postJob = job => {
    const newJob = {
      ...job,
      id: `j${Date.now()}`,
      clientId: user.id,
      status: 'open',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  };

  const acceptProposal = proposalId => {
    const accepted = proposals.find(item => item.id === proposalId);
    if (!accepted) return;
    const job = jobs.find(item => item.id === accepted.jobId);
    setProposals(prev =>
      prev.map(item => {
        if (item.id === proposalId) return { ...item, status: 'accepted' };
        if (item.jobId === accepted.jobId && item.status === 'pending') return { ...item, status: 'declined' };
        return item;
      })
    );
    setJobs(prev => prev.map(item => (item.id === accepted.jobId ? { ...item, status: 'in_progress' } : item)));
    if (job) {
      setMessages(prev => [
        ...prev,
        {
          id: `m${Date.now()}`,
          senderId: user.id,
          receiverId: accepted.freelancerId,
          jobId: job.id,
          content: `Your proposal for ${job.title} has been accepted.`,
          read: false,
          createdAt: 'Now'
        }
      ]);
    }
  };

  const declineProposal = proposalId => {
    setProposals(prev => prev.map(item => (item.id === proposalId ? { ...item, status: 'declined' } : item)));
  };

  const sendMessage = ({ receiverId, jobId, content }) => {
    setMessages(prev => [
      ...prev,
      {
        id: `m${Date.now()}`,
        senderId: user.id,
        receiverId,
        jobId,
        content,
        read: false,
        createdAt: 'Now'
      }
    ]);
  };

  const releasePayment = jobId => {
    setJobs(prev => prev.map(item => (item.id === jobId ? { ...item, status: 'closed' } : item)));
  };

  const rateProject = (jobId, rating, comment) => {
    const job = jobs.find(item => item.id === jobId);
    const accepted = proposals.find(item => item.jobId === jobId && item.status === 'accepted');
    if (!job || !accepted) return;
    const revieweeId = user.role === 'client' ? accepted.freelancerId : job.clientId;
    setUsers(prev =>
      prev.map(item => {
        if (item.id !== revieweeId) return item;
        return {
          ...item,
          reviews: [{ id: `r${Date.now()}`, text: comment, rating, by: user.name.split(' ')[0] }, ...item.reviews],
          avgRating: item.avgRating ? Number(((item.avgRating + rating) / 2).toFixed(1)) : rating
        };
      })
    );
  };

  const freelancers = useMemo(() => users.filter(item => item.role === 'freelancer'), [users]);
  const unreadCount = user ? messages.filter(item => item.receiverId === user.id && !item.read).length : 0;
  const activeJob = jobs.find(item => item.id === route.params.jobId);
  const profileUser = users.find(item => item.id === route.params.userId) || user;
  const otherUserId = route.params.otherUserId || (activeJob ? (user?.role === 'client' ? proposals.find(item => item.jobId === activeJob.id && item.status === 'accepted')?.freelancerId || freelancers[0]?.id : activeJob.clientId) : undefined);

  let screen = null;

  if (route.name === 'Splash') screen = <SplashScreen navigate={navigate} />;
  if (route.name === 'Login') screen = <LoginScreen navigate={navigate} loginAs={loginAs} />;
  if (route.name === 'SignUp') screen = <SignUpScreen navigate={navigate} setDraftUser={setDraftUser} />;
  if (route.name === 'RoleSelection') screen = <RoleSelectionScreen navigate={navigate} completeSignup={completeSignup} />;

  if (user && route.name === 'Home') {
    screen = <HomeScreen user={user} jobs={jobs} freelancers={freelancers} categories={categories} navigate={navigate} unreadCount={unreadCount} />;
  }
  if (user && route.name === 'Jobs') {
    screen = <JobsScreen user={user} jobs={jobs} navigate={navigate} unreadCount={unreadCount} />;
  }
  if (user && route.name === 'JobDetails') {
    screen = <JobDetailsScreen user={user} job={activeJob} proposals={proposals} navigate={navigate} />;
  }
  if (user && route.name === 'SubmitProposal') {
    screen = <SubmitProposalScreen user={user} job={activeJob} onSubmit={submitProposal} navigate={navigate} />;
  }
  if (user && route.name === 'PostJob') {
    screen = <PostJobScreen categories={categories} onSubmit={postJob} navigate={navigate} />;
  }
  if (user && route.name === 'ReviewProposals') {
    screen = <ReviewProposalsScreen job={activeJob} proposals={proposals} users={users} onAccept={acceptProposal} onDecline={declineProposal} navigate={navigate} />;
  }
  if (user && route.name === 'ChatList') {
    screen = <ChatListScreen user={user} messages={messages} users={users} jobs={jobs} navigate={navigate} unreadCount={unreadCount} />;
  }
  if (user && route.name === 'Chat') {
    screen = <ChatScreen user={user} users={users} job={activeJob} messages={messages} onSend={sendMessage} navigate={navigate} otherUserId={otherUserId} />;
  }
  if (user && route.name === 'Profile') {
    screen = <ProfileScreen currentUser={user} profileUser={profileUser} navigate={navigate} unreadCount={unreadCount} />;
  }
  if (user && route.name === 'WorkDelivery') {
    screen = <WorkDeliveryScreen user={user} job={activeJob} navigate={navigate} />;
  }
  if (user && route.name === 'PaymentRelease') {
    screen = <PaymentReleaseScreen job={activeJob} onReleasePayment={releasePayment} navigate={navigate} />;
  }
  if (user && route.name === 'Rating') {
    screen = <RatingScreen job={activeJob} onRate={rateProject} navigate={navigate} />;
  }

  return (
    <>
      <StatusBar style="dark" />
      {screen || <SplashScreen navigate={navigate} />}
    </>
  );
}
