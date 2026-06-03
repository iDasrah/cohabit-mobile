import {TabList, Tabs, TabSlot, TabTrigger} from "expo-router/ui";
import {StyleSheet, Text} from "react-native";
import {ClipboardList, Settings, LayoutDashboard} from "lucide-react-native";
import {JSX, useState} from "react";
import {colors} from "@/constants/colors";
import Header from "@/components/header";

type TabName = "dashboard" | "tasks" | "settings";
type TabHref = "/" | "/tasks" | "/settings";

const tabs: { name: TabName, href: TabHref, icon: JSX.Element, activeIcon: JSX.Element, label: string }[] = [
    {
        name: "dashboard",
        href: "/",
        icon: <LayoutDashboard/>,
        activeIcon: <LayoutDashboard color={colors.primary.base}/>,
        label: "Dashboard"
    },
    {
        name: "tasks",
        href: "/tasks",
        icon: <ClipboardList/>,
        activeIcon: <ClipboardList color={colors.primary.base}/>,
        label: "Tasks"
    },
    {
        name: "settings",
        href: "/settings",
        icon: <Settings/>,
        activeIcon: <Settings color={colors.primary.base}/>,
        label: "Settings"
    },
]

export default function TabsLayout() {
    const [activeTab, setActiveTab] = useState<TabName>("dashboard");

    const isActiveTab = (tabName: TabName) => activeTab === tabName;

    return (
        <Tabs style={style.container}>
            <Header />
            <TabSlot/>
            <TabList style={style.tab}>
                {tabs.map((tab) => (
                    <TabTrigger key={tab.name} name={tab.name} href={tab.href}
                                style={[style.tabTrigger, isActiveTab(tab.name) && style.activeTabTrigger]}
                                onPress={() => setActiveTab(tab.name)}>
                        {isActiveTab(tab.name) ? (
                            <>
                                {tab.activeIcon}
                                <Text style={isActiveTab(tab.name) && style.activeTabTriggerLabel}>{tab.label}</Text>
                            </>
                        ) : tab.icon}
                    </TabTrigger>
                ))}
            </TabList>
        </Tabs>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    tab: {
        backgroundColor: "white",
        margin: 10,
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 10,
        width: "80%",
        alignSelf: "center",
    },
    tabTrigger: {
        padding: 10,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    activeTabTrigger: {
        backgroundColor: colors.primary["95"],
        borderRadius: 15,
    },
    activeTabTriggerLabel: {
        color: colors.primary.base,
        fontWeight: "500",
    }
});