import HeroSection from "./components/hero"; 
import Footer from "./components/footer";
// ⬇️ শুধু নতুন Wrapper ফাইলটিকে ইম্পোর্ট করুন
import LazySectionWrapper from "./components/LazySectionWrapper"; 


export default function Home() {
  return (
    <main>
      <HeroSection /> 
      
      {/* Hero সেকশনের নিচের সব সেকশন এখন Lazy Load হবে */}
      <LazySectionWrapper /> 
      
      <Footer />
    </main>
  );
}