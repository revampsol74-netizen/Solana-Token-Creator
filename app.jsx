import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Helmet } from 'react-helmet';

// Styled components for the Home page
const HeroSection = styled.section`
  padding-top: 6rem;
  padding-bottom: 3rem;
  background: linear-gradient(to bottom right, hsl(var(--primary)), hsl(var(--secondary-600)));
  color: white;
`;

const Container = styled.div`
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  @media (min-width: 640px) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
  @media (min-width: 1024px) {
    padding-left: 2rem;
    padding-right: 2rem;
  }
`;

const HeroContent = styled.div`
  max-width: 64rem;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;

const HeroIcon = styled.div`
  width: 3rem;
  height: 3rem;
  background: linear-gradient(135deg, #ff4d94, #6b48ff);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const WalletButtonWrapper = styled.div`
  display: none;
  @media (max-width: 639px) {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  height: 2.75rem;
  border-radius: 0.375rem;
  padding-left: 2rem;
  padding-right: 2rem;
  color: white;
  background-color: #1f2937;
  border: 1px solid #374151;
  transition: background-color 0.2s ease, transform 0.2s ease;
  &:hover {
    background-color: #374151;
    transform: translateY(-2px);
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  white-space: nowrap;
  font-size: 0.875rem;
  font-weight: 500;
  height: 2.75rem;
  border-radius: 0.375rem;
  padding-left: 2rem;
  padding-right: 2rem;
  color: hsl(var(--primary-foreground));
  background-color: #f97316;
  transition: background-color 0.2s ease, transform 0.2s ease;
  &:hover {
    background-color: #ea580c;
    transform: translateY(-2px);
  }
`;

const StatsContainer = styled.div`
  margin-top: 4rem;
`;

const StatsCard = styled.div`
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 0.75rem;
  padding: 1.5rem;
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
`;

const StatsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  text-align: center;
`;

const StatItem = styled.div`
  width: 33.333%;
  @media (min-width: 640px) {
    width: auto;
  }
`;

const StatValue = styled.div`
  font-size: 1.875rem;
  font-weight: 700;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
`;

const FeaturesSection = styled.section`
  padding-top: 4rem;
  padding-bottom: 4rem;
  background-color: #030712;
`;

const SectionTitle = styled.h2`
  font-size: 1.875rem;
  font-weight: 700;
  color: white;
`;

const SectionDescription = styled.p`
  margin-top: 1rem;
  font-size: 1.25rem;
  color: #d1d5db;
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const FeatureCard = styled.div`
  background-color: #111827;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #1f2937;
`;

const FeatureIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #ff4d94, #6b48ff);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: white;
`;

const FeatureDescription = styled.p`
  color: #d1d5db;
`;

const BuildingSection = styled.section`
  padding-top: 4rem;
  padding-bottom: 4rem;
  background-color: #111827;
`;

const BuildingGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 80rem;
  margin-left: auto;
  margin-right: auto;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const BuildingCard = styled.div`
  background-color: #1f2937;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #374151;
  transition: all 0.3s ease;
  cursor: pointer;
  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    background-color: #1d242f;
  }
`;

const BuildingIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  &.create-token {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    color: white;
  }
  &.trending {
    background: linear-gradient(135deg, #f97316, #ea580c);
    color: white;
  }
  &.liquidity {
    background: linear-gradient(135deg, #1d4ed8, #2563eb);
    color: white;
  }
`;

const BuildingTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: white;
`;

const BuildingDescription = styled.p`
  color: #d1d5db;
`;

const LearnSection = styled.section`
  padding-top: 4rem;
  padding-bottom: 4rem;
  background-color: #030712;
`;

const LearnCard = styled.div`
  max-width: 64rem;
  margin-left: auto;
  margin-right: auto;
  background: linear-gradient(to right, rgba(var(--primary-rgb), 0.2), rgba(147, 51, 234, 0.2));
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #1f2937;
`;

const LearnContent = styled.div`
  padding: 2rem;
`;

const LearnIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #ff4d94, #6b48ff);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const LearnTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
`;

const LearnDescription = styled.p`
  color: #d1d5db;
  margin-bottom: 1.5rem;
`;

const LearnButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border: 1px solid transparent;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.375rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  color: white;
  background-color: hsl(var(--primary));
  transition: background-color 0.2s ease;
  &:hover {
    background-color: hsl(var(--primary) / 0.9);
  }
`;

const Icon = styled.i`
  margin-left: 0.5rem;
`;

function Home() {
  console.log('Home rendering');

  return (
    <div>
      <Helmet>
        <title>TokenClub - Fast Token Creation on Solana</title>
        <meta
          name="description"
          content="Create Solana tokens quickly with TokenClub. Built with Token 2022 Program for meme coins and custom tokens."
        />
        <meta
          name="keywords"
          content="Solana token maker, Token creator, Meme coin maker, Token creator on Solana, Token 2022 Program, Create Solana token"
        />
        <meta property="og:title" content="TokenClub - Fast Token Creation on Solana" />
        <meta
          property="og:description"
          content="Create Solana tokens quickly with TokenClub. Built with Token 2022 Program for meme coins and custom tokens."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-tokenclub-url.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="TokenClub - Fast Token Creation on Solana" />
        <meta
          name="twitter:description"
          content="Create Solana tokens quickly with TokenClub. Built with Token 2022 Program for meme coins and custom tokens."
        />
      </Helmet>

      {/* Hero Section */}
      <HeroSection>
        <Container>
          <HeroContent>
            <HeroIcon>
              <i className="ri-rocket-line text-2xl"></i>
            </HeroIcon>
            <WalletButtonWrapper>
              <appkit-button />
            </WalletButtonWrapper>
            <HeroTitle>Create Solana Tokens in Minutes</HeroTitle>
            <HeroDescription>
              Launch your own token on Solana with just a few clicks. No coding required.
            </HeroDescription>
            <ButtonGroup>
              <PrimaryButton to="/create-token">Create Token</PrimaryButton>
              <SecondaryButton to="/copy-trending">Trending Tokens</SecondaryButton>
            </ButtonGroup>
          </HeroContent>
        </Container>
        <StatsContainer>
          <Container>
            <StatsCard>
              <StatsGrid>
                <StatItem>
                  <StatValue>1000+</StatValue>
                  <StatLabel>Tokens Created</StatLabel>
                </StatItem>
                <StatItem>
                  <StatValue>50M+</StatValue>
                  <StatLabel>Transaction Volume</StatLabel>
                </StatItem>
                <StatItem>
                  <StatValue>2,000+</StatValue>
                  <StatLabel>Daily Users</StatLabel>
                </StatItem>
              </StatsGrid>
            </StatsCard>
          </Container>
        </StatsContainer>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection>
        <Container>
          <div className="text-center mb-12">
            <SectionTitle>Why Create Tokens with Us?</SectionTitle>
            <SectionDescription>
              Everything you need to launch your token on Solana's Token 2022 Program
            </SectionDescription>
          </div>
          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>
                <i className="ri-flashlight-line text-xl"></i>
              </FeatureIcon>
              <FeatureTitle>Fast & Simple</FeatureTitle>
              <FeatureDescription>
                Create your token in minutes with our simple 3-step process. No coding knowledge required.
              </FeatureDescription>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>
                <i className="ri-shield-check-line text-xl"></i>
              </FeatureIcon>
              <FeatureTitle>Secure & Reliable</FeatureTitle>
              <FeatureDescription>
                Built on Solana's Token 2022 Program for enhanced features and security.
              </FeatureDescription>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>
                <i className="ri-wallet-3-line text-xl"></i>
              </FeatureIcon>
              <FeatureTitle>Wallet Integration</FeatureTitle>
              <FeatureDescription>
                Seamless integration with Phantom, Solflare, and Coinbase wallets for a smooth experience.
              </FeatureDescription>
            </FeatureCard>
          </FeaturesGrid>
        </Container>
      </FeaturesSection>

      {/* Start Building Section */}
      <BuildingSection>
        <Container>
          <div className="text-center mb-12">
            <SectionTitle>Start Building on Solana</SectionTitle>
            <SectionDescription>
              Everything you need to create, launch, and manage your token
            </SectionDescription>
          </div>
          <BuildingGrid>
            <Link to="/create-token">
              <BuildingCard>
                <BuildingIcon className="create-token">
                  <i className="ri-coin-line text-xl"></i>
                </BuildingIcon>
                <BuildingTitle>Create Token</BuildingTitle>
                <BuildingDescription>
                  Launch your own token on Solana with our easy-to-use token creator
                </BuildingDescription>
              </BuildingCard>
            </Link>
            <Link to="/copy-trending">
              <BuildingCard>
                <BuildingIcon className="trending">
                  <i className="ri-fire-line text-xl"></i>
                </BuildingIcon>
                <BuildingTitle>Trending Tokens</BuildingTitle>
                <BuildingDescription>
                  Discover and copy the most popular tokens on Solana
                </BuildingDescription>
              </BuildingCard>
            </Link>
            <Link to="/create-liquidity">
              <BuildingCard>
                <BuildingIcon className="liquidity">
                  <i className="ri-water-flash-line text-xl"></i>
                </BuildingIcon>
                <BuildingTitle>Add Liquidity</BuildingTitle>
                <BuildingDescription>
                  Create liquidity pools for your token on popular DEXs
                </BuildingDescription>
              </BuildingCard>
            </Link>
          </BuildingGrid>
        </Container>
      </BuildingSection>

      {/* Learn More Section */}
      <LearnSection>
        <Container>
          <LearnCard>
            <LearnContent>
              <LearnIcon>
                <i className="ri-book-open-line text-xl"></i>
              </LearnIcon>
              <LearnTitle>Learn More About Solana Tokens</LearnTitle>
              <LearnDescription>
                Discover everything you need to know about creating and managing tokens on Solana. Our comprehensive guides cover the basics to advanced topics.
              </LearnDescription>
              <LearnButton to="/learn">
                Explore Resources
                <Icon className="ri-arrow-right-line"></Icon>
              </LearnButton>
            </LearnContent>
          </LearnCard>
        </Container>
      </LearnSection>
    </div>
  );
}

export default Home;
