import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
    return (
        <SignUp
            appearance={{
                baseTheme: undefined,
                variables: {
                    colorPrimary: "#fafafa",
                    colorBackground: "#09090b",
                    colorInputBackground: "#27272a",
                    colorInputText: "#fafafa",
                    colorText: "#fafafa",
                    colorTextSecondary: "#a1a1aa",
                    colorDanger: "#7f1d1d",
                },
                elements: {
                    formButtonPrimary: "bg-primary text-primary-foreground hover:bg-primary/90",
                    card: "bg-card border border-border shadow-lg",
                    headerTitle: "text-foreground",
                    headerSubtitle: "text-muted-foreground",
                    socialButtonsBlockButton: "bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80",
                    formFieldLabel: "text-foreground",
                    formFieldInput: "bg-input border-border text-foreground",
                    footerActionLink: "text-primary hover:text-primary/80",
                },
            }}
        />
    )
}
