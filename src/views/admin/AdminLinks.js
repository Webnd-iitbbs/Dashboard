import { LayoutDashboard, Trophy, User, UserCheck, Users } from "lucide-react"

const AdminLinks = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard
    }, {
        title: "Members",
        href: "/members",
        icon: Users
    }, {
        title: "Leaderboard",
        href: "/leaderboard",
        icon: Trophy
    },
    {
        title: "Mentors",
        href: "/mentors",
        icon: UserCheck
    }, {
        title: "Profile",
        href: "/profile",
        icon: User
    }
]
export default AdminLinks;