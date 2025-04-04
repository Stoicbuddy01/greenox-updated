'use client'
import { useState, useEffect } from 'react'
import { Coins, ArrowUpRight, ArrowDownRight, Gift, AlertCircle, Loader, Zap, Trophy, Star, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getUserByEmail, getRewardTransactions, getAvailableRewards, redeemReward, createTransaction } from '@/utils/db/actions'
import { toast } from 'react-hot-toast'
import { Progress } from '@/components/ui/progress'

type Transaction = {
  id: number
  type: 'earned_report' | 'earned_collect' | 'redeemed'
  amount: number
  description: string
  date: string
}

type Reward = {
  id: number
  name: string
  cost: number
  description: string | null
  collectionInfo: string
}

export default function RewardsPage() {
  const [user, setUser] = useState<{ id: number; email: string; name: string } | null>(null)
  const [balance, setBalance] = useState(0)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [rewards, setRewards] = useState<Reward[]>([])
  const [loading, setLoading] = useState(true)
  const [nextMilestone, setNextMilestone] = useState(100)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const fetchUserDataAndRewards = async () => {
      setLoading(true)
      try {
        const userEmail = localStorage.getItem('userEmail')
        if (userEmail) {
          const fetchedUser = await getUserByEmail(userEmail)
          if (fetchedUser) {
            setUser(fetchedUser)
            const fetchedTransactions = await getRewardTransactions(fetchedUser.id)
            setTransactions(fetchedTransactions as Transaction[])
            const fetchedRewards = await getAvailableRewards(fetchedUser.id)
            setRewards(fetchedRewards.filter(r => r.cost > 0))
            const calculatedBalance = fetchedTransactions.reduce((acc, transaction) => {
              return transaction.type.startsWith('earned') ? acc + transaction.amount : acc - transaction.amount
            }, 0)
            const newBalance = Math.max(calculatedBalance, 0)
            setBalance(newBalance)
            
            // Calculate progress towards next milestone
            const milestone = Math.ceil(newBalance / 100) * 100
            setNextMilestone(milestone)
            setProgress(Math.min((newBalance / milestone) * 100, 100))
          } else {
            toast.error('User not found. Please log in again.')
          }
        } else {
          toast.error('User not logged in. Please log in.')
        }
      } catch (error) {
        console.error('Error fetching user data and rewards:', error)
        toast.error('Failed to load rewards data. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchUserDataAndRewards()
  }, [])

  const handleRedeemReward = async (rewardId: number) => {
    if (!user) {
      toast.error('Please log in to redeem rewards.')
      return
    }

    const reward = rewards.find(r => r.id === rewardId)
    if (reward && balance >= reward.cost && reward.cost > 0) {
      try {
        if (balance < reward.cost) {
          toast.error('Insufficient balance to redeem this reward')
          return
        }

        await redeemReward(user.id, rewardId);
        await createTransaction(user.id, 'redeemed', reward.cost, `Redeemed ${reward.name}`);
        await refreshUserData();

        toast.success(`You have successfully redeemed: ${reward.name}`, {
          icon: <Gift className="text-yellow-400" />,
          style: {
            background: '#f0fdf4',
            color: '#166534',
            border: '1px solid #bbf7d0'
          }
        })
      } catch (error) {
        console.error('Error redeeming reward:', error)
        toast.error('Failed to redeem reward. Please try again.')
      }
    } else {
      toast.error('Insufficient balance or invalid reward cost')
    }
  }

  const handleRedeemAllPoints = async () => {
    if (!user) {
      toast.error('Please log in to redeem points.');
      return;
    }

    if (balance > 0) {
      try {
        await redeemReward(user.id, 0);
        await createTransaction(user.id, 'redeemed', balance, 'Redeemed all points');
        await refreshUserData();

        toast.success(`You have successfully redeemed all your points!`, {
          icon: <Zap className="text-yellow-400" />,
          style: {
            background: '#f0fdf4',
            color: '#166534',
            border: '1px solid #bbf7d0'
          }
        })
      } catch (error) {
        console.error('Error redeeming all points:', error);
        toast.error('Failed to redeem all points. Please try again.');
      }
    } else {
      toast.error('No points available to redeem')
    }
  }

  const refreshUserData = async () => {
    if (user) {
      const fetchedUser = await getUserByEmail(user.email);
      if (fetchedUser) {
        const fetchedTransactions = await getRewardTransactions(fetchedUser.id);
        setTransactions(fetchedTransactions as Transaction[]);
        const fetchedRewards = await getAvailableRewards(fetchedUser.id);
        setRewards(fetchedRewards.filter(r => r.cost > 0));
        
        const calculatedBalance = fetchedTransactions.reduce((acc, transaction) => {
          return transaction.type.startsWith('earned') ? acc + transaction.amount : acc - transaction.amount
        }, 0)
        const newBalance = Math.max(calculatedBalance, 0)
        setBalance(newBalance)
        
        const milestone = Math.ceil(newBalance / 100) * 100
        setNextMilestone(milestone)
        setProgress(Math.min((newBalance / milestone) * 100, 100))
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader className="animate-spin h-10 w-10 text-green-500" />
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 mb-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Rewards</h1>
            <p className="opacity-90 max-w-lg">
              Earn points by reporting and collecting waste, then redeem them for exciting rewards!
            </p>
          </div>
          <div className="mt-4 md:mt-0 bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[200px]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Current Balance</p>
                <p className="text-3xl font-bold flex items-center">
                  <Coins className="w-6 h-6 mr-2 text-yellow-300" />
                  {balance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress to next milestone */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold text-gray-800">Progress to Next Milestone</h2>
          <span className="text-sm font-medium text-green-600">
            {balance}/{nextMilestone} points
          </span>
        </div>
        <Progress value={progress} className="h-3" />
        <p className="text-sm text-gray-500 mt-2">
          {nextMilestone - balance > 0 ? (
            <>Just {nextMilestone - balance} more points to unlock your next reward tier!</>
          ) : (
            <>You've reached a milestone! Check out the rewards below.</>
          )}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Transactions Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Recent Activity
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {transactions.length > 0 ? (
                transactions.slice(0, 5).map(transaction => (
                  <div key={transaction.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        {transaction.type === 'earned_report' ? (
                          <div className="p-2 rounded-full bg-green-100 mr-3">
                            <ArrowUpRight className="w-5 h-5 text-green-600" />
                          </div>
                        ) : transaction.type === 'earned_collect' ? (
                          <div className="p-2 rounded-full bg-blue-100 mr-3">
                            <ArrowUpRight className="w-5 h-5 text-blue-600" />
                          </div>
                        ) : (
                          <div className="p-2 rounded-full bg-red-100 mr-3">
                            <ArrowDownRight className="w-5 h-5 text-red-600" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-800">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleString()}</p>
                        </div>
                      </div>
                      <span className={`font-semibold ${transaction.type.startsWith('earned') ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.type.startsWith('earned') ? '+' : '-'}{transaction.amount}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                    <AlertCircle className="h-6 w-6 text-gray-400" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900">No activity yet</h3>
                  <p className="mt-1 text-sm text-gray-500">Start earning points by reporting or collecting waste!</p>
                </div>
              )}
            </div>
            {transactions.length > 5 && (
              <div className="p-4 border-t border-gray-100 text-center">
                <Button variant="ghost" className="text-green-600 hover:text-green-700">
                  View all activity
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Rewards Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <Star className="w-5 h-5 mr-2 text-yellow-500" />
                Available Rewards
              </h2>
            </div>
            <div className="p-4">
              {rewards.length > 0 ? (
                <div className="space-y-4">
                  {rewards.map(reward => (
                    <div key={reward.id} className="p-4 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">{reward.name}</h3>
                        <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                          {reward.cost} pts
                        </span>
                      </div>
                      {reward.description && (
                        <p className="text-gray-600 mb-3">{reward.description}</p>
                      )}
                      <p className="text-sm text-gray-500 mb-4 flex items-center">
                        <ShoppingCart className="w-4 h-4 mr-1.5" />
                        {reward.collectionInfo}
                      </p>
                      {reward.id === 0 ? (
                        <Button 
                          onClick={handleRedeemAllPoints}
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-md"
                          disabled={balance === 0}
                        >
                          <Zap className="w-4 h-4 mr-2" />
                          Redeem All Points
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => handleRedeemReward(reward.id)}
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-md"
                          disabled={balance < reward.cost}
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          Redeem Now
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 mb-4">
                    <AlertCircle className="h-6 w-6 text-yellow-500" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900">No rewards available</h3>
                  <p className="mt-1 text-sm text-gray-500">Check back later for new rewards!</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-500">Total Points Earned</p>
                <p className="text-2xl font-bold text-green-600">
                  {transactions
                    .filter(t => t.type.startsWith('earned'))
                    .reduce((sum, t) => sum + t.amount, 0)}
                </p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-500">Rewards Redeemed</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {transactions.filter(t => t.type === 'redeemed').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}