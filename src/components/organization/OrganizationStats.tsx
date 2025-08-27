import React, { useEffect, useState } from 'react'
import StatsCard from './StatsCard'
import axios from 'axios'
import { BASE_URL } from '../../config/url'

interface StatsData {
  totalOrganizations: number;
  totalCampaigns: number;
  activeCampaigns: number;
  totalFundsRaised: number;
  totalDonations: number;
  averageDonation: number;
}

const OrganizationStats = () => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        // Fetch organization count
        const orgResponse = await axios.get(`${BASE_URL}/organization/with-status?statusFilter=approved`);
        const totalOrganizations = orgResponse.data?.length || 0;

        // Fetch campaign stats
        const campaignResponse = await axios.get(`${BASE_URL}/analytics/campaign/stats`);
        const campaignData = campaignResponse.data;

        // Fetch donation stats
        const donationResponse = await axios.get(`${BASE_URL}/analytics/donations/stats`);
        const donationData = donationResponse.data;

        setStats({
          totalOrganizations,
          totalCampaigns: campaignData.totalCampaigns || 0,
          activeCampaigns: campaignData.activeCampaigns || 0,
          totalFundsRaised: campaignData.totalFundsRaised || 0,
          totalDonations: donationData.totalDonations || 0,
          averageDonation: donationData.avergeDonation || 0,
        });

      } catch (error) {
        console.error('Error fetching organization stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-8 text-gray-500">
        Failed to load statistics
      </div>
    );
  }

  const statsArray = [
    {
      name: 'Total Organizations',
      value: stats.totalOrganizations.toString()
    },
    {
      name: 'Total Campaigns',
      value: stats.totalCampaigns.toString()
    },
    {
      name: 'Active Campaigns',
      value: stats.activeCampaigns.toString()
    },
    {
      name: 'Total Funds Raised',
      value: `R${stats.totalFundsRaised.toLocaleString()}`
    },
    {
      name: 'Total Donations',
      value: stats.totalDonations.toString()
    },
    {
      name: 'Average Donation',
      value: `R${stats.averageDonation.toLocaleString()}`
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {statsArray.map((stat, index) => (
        <StatsCard key={index} name={stat.name} value={stat.value} />
      ))}
    </div>
  )
}

export default OrganizationStats
