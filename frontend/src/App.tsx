import React from "react";
import { Authenticator } from "@aws-amplify/ui-react";
import { signOut } from "aws-amplify/auth";
import "@aws-amplify/ui-react/styles.css";
import ImageGallery from "./components/ImageGallery";

/**
 * De hoofdcomponent van de app.
 *
 * <Authenticator> is een component van Amplify UI die automatisch
 * login- en registratieformulieren toont. Pas als de gebruiker
 * is ingelogd, wordt de children-functie aangeroepen met de user info.
 *
 * Dit is het hart van de beveiligde app:
 * - Niet ingelogd → je ziet het login/registratie formulier
 * - Wel ingelogd → je ziet de afbeeldingen gallery
 */
export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Authenticator>
        {({ user }) => (
          <>
            <header
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1rem 2rem",
                backgroundColor: "#232f3e",
                color: "#fff",
              }}
            >
              <h1 style={{ margin: 0, fontSize: "1.3rem" }}>
                AWS Demo — Image Gallery
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                  {user?.signInDetails?.loginId}
                </span>
                <button
                  onClick={() => signOut()}
                  style={{
                    padding: "0.4rem 1rem",
                    borderRadius: "6px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    backgroundColor: "transparent",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  Uitloggen
                </button>
              </div>
            </header>
            <main>
              <ImageGallery />
            </main>
          </>
        )}
      </Authenticator>
    </div>
  );
}
