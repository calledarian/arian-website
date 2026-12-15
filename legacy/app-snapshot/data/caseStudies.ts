export interface CaseImage {
  src: string;
  alt: string;
}

export interface CaseSection {
  id: string;
  title: string;
  content?: string;
  listItems?: string[];
  images?: CaseImage[];
  codeSnippet?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  sections: CaseSection[];
  heroImage?: CaseImage;
  wrapUp?: { title: string; content: string };
  footerNote?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "cms-platform",
    title: "CMS Platform for Educational Organization",
    description:
      "A full-stack CMS platform built to manage events, announcements, and content for an educational organization.",
    sections: [
      {
        id: "overview",
        title: "Project Overview",
        content:
          "I built a full-stack CMS platform for an educational organization to help them manage events, announcements, and internal content in one centralized system.",
        listItems: [
          "Secure admin dashboard for content management",
          "Event publishing and updates system",
          "Structured content workflow for staff",
          "Role-based access control",
        ],
        images: [
          { src: "/CMS/cambodia-bible-education-centre.png", alt: "CMS platform overview" },
          { src: "/CMS/cambodia-bible-education-centre-2.png", alt: "CMS dashboard view" },
        ],
      },
      {
        id: "features",
        title: "Core Features",
        content:
          "The system focuses on simplicity for staff while maintaining flexibility for managing different types of content.",
        listItems: [
          "Create, edit, and publish events instantly",
          "Manage announcements and public content",
          "Organized content structure for easy navigation",
          "Media support for images and event details",
        ],
      },
      {
        id: "admin",
        title: "Admin Dashboard",
        content:
          "The admin dashboard is the core of the system, designed to be fast, minimal, and easy for non-technical users.",
        listItems: [
          "Clean dashboard UI for daily operations",
          "Quick editing tools for content updates",
          "Secure login and session handling",
          "Optimized for speed and usability",
        ],
        images: [
          { src: "/CMS/cambodia-bible-education-centre-3.png", alt: "Admin dashboard UI" },
          { src: "/CMS/cambodia-bible-education-centre-4.png", alt: "Content editing interface" },
        ],
      },
      {
        id: "workflow",
        title: "Content Workflow",
        content:
          "The system replaces manual posting with a structured workflow that ensures content is always consistent and controlled.",
        listItems: [
          "Draft → Review → Publish flow",
          "Controlled publishing for events and announcements",
          "Reduced dependency on manual updates",
          "Clear separation between admin roles",
        ],
      },
      {
        id: "deployment",
        title: "Deployment",
        content:
          "The platform is deployed and actively used by the organization at bec.cheddybytes.com.",
        listItems: [
          "Hosted as a full-stack web application",
          "Optimized for mobile and desktop use",
          "Secure backend API integration",
          "Production-ready environment setup",
        ],
      },
      {
        id: "outcome",
        title: "Real-World Impact",
        content:
          "This system helped the organization move from manual updates to a structured digital workflow, improving consistency and reducing operational overhead.",
        listItems: [
          "Faster content publishing",
          "Reduced manual coordination",
          "Improved organization of events",
          "Easier long-term content management",
        ],
      },
    ],
  },
  {
    slug: "tour-system",
    title: "Tour Booking System (Full-Stack Platform)",
    description:
      "A full-stack travel booking system for managing tour packages, customer bookings, and admin operations.",
    sections: [
      {
        id: "overview",
        title: "Project Overview",
        content:
          "I built a full-stack tour booking system that allows users to browse travel packages, submit bookings, and receive confirmations while administrators manage everything through a secure backend system.",
        listItems: [
          "Customer-facing booking interface for tour selection",
          "Admin system for managing packages and bookings",
          "Secure authentication and protected routes",
          "Backend API handling booking logic and validation",
        ],
      },
      {
        id: "features",
        title: "Core Features",
        content:
          "The system focuses on simplifying the booking process while giving administrators full control over travel packages and reservations.",
        listItems: [
          "Browse available tour packages with details and images",
          "Submit booking requests with user information",
          "Real-time booking status updates",
          "Admin tools for creating and updating packages",
        ],
        images: [
          { src: "/BMS/booking-management-system-2.png", alt: "Package details screen" },
          { src: "/BMS/booking-management-system-3.png", alt: "Package creation screen" },
          { src: "/BMS/booking-management-system-4.png", alt: "Tour booking screen" },
          {
            src: "/BMS/booking-management-system-5.png",
            alt: "Tour status tracking via client verification code",
          },
          { src: "/BMS/booking-management-system.png", alt: "Admin booking management" },
        ],
      },
      {
        id: "booking-flow",
        title: "Booking Flow",
        content:
          "The booking process is designed to be simple for users while ensuring structured handling on the backend.",
        listItems: [
          "User selects a tour package",
          "Fills out booking form with required details",
          "Request is sent to backend API",
          "Admin reviews and confirms booking",
          "Confirmation is sent back to user",
        ],
      },
      {
        id: "admin",
        title: "Admin Dashboard",
        content:
          "The admin side of the system provides full control over tour operations in a clean and efficient interface.",
        listItems: [
          "Create, edit, and delete tour packages",
          "Manage incoming bookings",
          "Approve or reject reservations",
          "View booking history and customer data",
        ],
      },
      {
        id: "security",
        title: "Security & Reliability",
        content:
          "The system was built with security and stability in mind to ensure safe booking operations.",
        listItems: [
          "JWT-based authentication for admin access",
          "Protected API routes for sensitive operations",
          "Input validation for booking requests",
          "Rate limiting to prevent abuse",
        ],
      },
      {
        id: "outcome",
        title: "Real-World Outcome",
        content:
          "This system replaced manual booking handling with a structured digital workflow, improving efficiency and reducing communication overhead.",
        listItems: [
          "Faster booking processing",
          "Reduced manual coordination",
          "Clear booking tracking system",
          "Scalable structure for future expansion",
        ],
      },
    ],
  },
  {
    slug: "food-ordering-webapp",
    title: "Telegram Restaurant Mini App & Order Bot",
    description:
      "A Telegram Mini App and NestJS backend for restaurant ordering, staff workflow automation, and order routing.",
    footerNote: "If you come this far, thank you.",
    sections: [
      {
        id: "introduction",
        title: "Project Overview",
        content:
          "I built a full-stack Telegram ordering system combining a Next.js Mini App with a NestJS backend. The goal was to let customers place restaurant orders directly inside Telegram while giving staff a structured, automated workflow behind the scenes.",
        listItems: [
          "Customer-facing Mini App built with Next.js for fast ordering inside Telegram.",
          "Backend API built with NestJS handling orders, status flow, and admin actions.",
          "SQLite database used for lightweight persistence and blacklist control.",
          "Telegram authentication for secure user access via widget login.",
          "Telegram Bot automation for routing orders between admin and staff groups.",
        ],
        images: [
          { src: "/SHW/menu.png", alt: "Menu screen" },
          { src: "/SHW/new_order.jpg", alt: "New order view" },
        ],
      },
      {
        id: "frontend-features",
        title: "Customer Experience (Mini App)",
        content:
          "The frontend focuses entirely on speed and simplicity. Customers can browse a menu, build an order, and complete checkout in a few steps without leaving Telegram.",
        listItems: [
          "Dynamic menu system organized by categories and items.",
          "Cart system with real-time updates and item management.",
          "Simple 3-step checkout flow:",
          "  1. Customer details (name, phone, address, notes)",
          "  2. Branch selection",
          "  3. Payment choice (Cash on Delivery or QR payment)",
          "Telegram login integration for secure identity verification.",
          "Direct submission of orders to backend via Telegram Web App API.",
        ],
        images: [
          { src: "/SHW/quantity.png", alt: "Item quantity selector" },
          { src: "/SHW/payment.png", alt: "Payment screen" },
          { src: "/SHW/telegramlogin.png", alt: "Telegram login screen" },
        ],
      },
      {
        id: "backend-features",
        title: "Backend System (Order Workflow Engine)",
        content:
          "The backend is responsible for turning raw orders into a structured workflow that staff can manage in real time.",
        listItems: [
          "Incoming orders are sent to an admin (boss) Telegram group with action buttons.",
          "Admin can confirm or cancel orders instantly.",
          "Confirmed orders are forwarded to a staff group for preparation.",
          "Order lifecycle management: Confirmed → Preparing → Delivering → Completed.",
          "Blacklist system prevents flagged users from placing new orders.",
          "Supports multiple concurrent orders with isolated workflows.",
          "No customer-side status spam — updates are internal only.",
        ],
        images: [
          { src: "/SHW/prepare_order.jpg", alt: "Order preparation view in Telegram" },
        ],
      },
      {
        id: "development-timeline",
        title: "How It Was Built (21-Day Build Process)",
        content:
          "The system was built in a structured 3-week cycle, focusing first on core functionality, then backend automation, and finally full integration and testing.",
        listItems: [
          "Week 1: Built the Next.js Mini App, menu system, cart, and checkout flow with Telegram login.",
          "Week 2: Developed NestJS backend, order routing logic, and blacklist system using SQLite.",
          "Week 3: Connected frontend and backend, tested multi-order scenarios, fixed edge cases, and deployed via Telegram Web App.",
        ],
      },
      {
        id: "deployment-hosting",
        title: "Deployment Setup",
        content:
          "The system is split between frontend and backend hosting to ensure reliability and scalability.",
        listItems: [
          "Frontend deployed as a Telegram Web App via BotFather configuration.",
          "Backend hosted on Render for continuous API availability.",
          "SQLite used for lightweight operational data and blacklist storage.",
        ],
      },
      {
        id: "why-this-works",
        title: "Why This System Works Well",
        listItems: [
          "Minimal friction ordering directly inside Telegram.",
          "Clear internal workflow for staff reduces confusion.",
          "Automated routing replaces manual order handling.",
          "Lightweight backend keeps performance fast and stable.",
          "Blacklist protection prevents abuse without slowing users down.",
          "Scales naturally with multiple simultaneous orders.",
        ],
      },
    ],
  },
  {
    slug: "expo-audio-waveform",
    title: "Building an Audio Waveform in Expo Audio: iOS & Android",
    description:
      "Ditch the deprecated expo-av API. Build a live-metered audio recorder with a WhatsApp-style waveform using expo-audio.",
    heroImage: {
      src: "/EXPO/expo-audio-soundwave.jpg",
      alt: "Expo Audio Waveform visualization",
    },
    wrapUp: {
      title: "Wrapping Up",
      content:
        "And that is it! You now have a smooth, responsive audio recorder with a cool waveform visualizer built on the right APIs. Using a fixed buffer loop keeps your production workspace clean, fast, and light.",
    },
    sections: [
      {
        id: "the-problem",
        title: "1. The Elephant in the Room: expo-av vs. expo-audio",
        content:
          "If you've been looking up React Native audio tutorials, you've probably hit a wall of guides using `expo-av`. Here is the truth: for modern audio recording and visualization, `expo-av` is outdated. `expo-audio` is the modern standard provided by Expo. It gives us granular control and features that the older library struggles with, specifically:",
        listItems: [
          "**Live decibel metering** out-of-the-box (crucial for our waveform visualizer).",
          "**Modern hooks** like `useAudioRecorder` that drastically reduce boilerplate.",
          "**Better native performance** for low-latency audio streams.",
        ],
      },
      {
        id: "install",
        title: "2. Getting Started: Installation",
        content:
          "Let's ditch the old methods and bring in the right tool for the job. Run this in your terminal to install the modern `expo-audio` library:",
        codeSnippet: "npx expo install expo-audio",
      },
      {
        id: "expo-audio-config",
        title: "3. Configuring Permissions in app.json",
        content:
          "Before we can visualize audio, we need permission to capture it. We handle this inside the app.json file. The expo-audio plugin simplifies this process across both iOS and Android platforms.",
        codeSnippet: `{
  "expo": {
    "plugins": [
      [
        "expo-audio",
        {
          "microphonePermission": "Allow $(PRODUCT_NAME) to access your microphone."
        }
      ]
    ]
  }
}`,
        listItems: [
          "The **microphonePermission** string is exactly what iOS users will see when the system prompt appears.",
          "For **Android**, the plugin automatically injects the necessary microphone entries into your manifest layout.",
        ],
      },
      {
        id: "recorderHook",
        title: "4. The Engine: Building a Custom Recorder Hook",
        content:
          "Instead of cluttering our UI components with audio logic, we extract the brains of the operation into a custom hook. This hook handles permissions, starts/stops recording, and safely captures decibel readings.",
        codeSnippet: `import { useEffect, useRef, useState } from "react";
import {
  useAudioRecorder,
  useAudioRecorderState,
  RecordingPresets,
  AudioModule,
  setAudioModeAsync,
} from "expo-audio";
import { Alert } from "react-native";

export default function useAudioRecorderHook() {
  const [audioUri, setAudioUri] = useState<string | null>(null);

  const recorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    isMeteringEnabled: true,
  });

  const recorderState = useAudioRecorderState(recorder);
  const latestDecibel = useRef<number | null>(null);

  useEffect(() => {
    if (recorderState.metering != null) {
      latestDecibel.current = recorderState.metering;
    }

    if (!recorderState.isRecording && recorderState.uri) {
      setAudioUri(recorderState.uri);
    }
  }, [recorderState.metering, recorderState.isRecording, recorderState.uri]);

  const startOrStopRecording = async () => {
    try {
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Permission required");
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      if (recorderState.isRecording) {
        await recorder.stop();
      } else {
        await recorder.prepareToRecordAsync();
        recorder.record();
      }
    } catch (e) {
      console.error("Failed to start or stop recording:", e);
      Alert.alert(
        "Recording Error",
        "An error occurred while managing the recording."
      );
    }
  };

  return {
    recordingInProgress: recorderState.isRecording,
    currentDecibel: recorderState.metering ?? null,
    audioUri,
    startOrStopRecording,
    latestDecibel,
  };
}`,
        listItems: [
          "**isMeteringEnabled: true** is the magic switch that gives us real-time visual streams.",
          "**Performance Secret:** We store the decibel reading inside a `useRef`. Because decibels update dozens of times per second, state would cause endless, laggy re-renders.",
          "**Clean Cleanup:** The state only locks in the final URI when the recording has successfully finalized.",
        ],
      },
      {
        id: "waveform",
        title: "5. The Visuals: Building the WhatsApp-Style Waveform",
        content:
          "Now for the visual payoff. We want a smooth, scrolling set of bars that react to voice input. To make it look natural, we apply a mathematical normalization and a slight random variance (the 'WhatsApp wiggle').",
        codeSnippet: `import { useEffect, useState } from "react";
import { View } from "react-native";

export default function WaveformDisplay({
  recordingInProgress,
  latestDecibel,
}: {
  recordingInProgress: boolean;
  latestDecibel: React.MutableRefObject<number | null>;
}) {
  const [waveformHeights, setWaveformHeights] = useState<number[]>([]);
  const maxBars = 50;

  useEffect(() => {
    if (!recordingInProgress) return;
    setWaveformHeights([]);

    let waveformBuffer: number[] = [];
    const interval = setInterval(() => {
      if (latestDecibel.current != null) {
        const normalized = Math.max(
          0,
          Math.min(1, (latestDecibel.current + 60) / 60)
        );
        const variation = 0.6 + Math.random() * 0.1;
        const height = normalized * 40 * variation;

        waveformBuffer.push(height);
        if (waveformBuffer.length > maxBars) waveformBuffer.shift();

        setWaveformHeights([...waveformBuffer]);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [recordingInProgress, latestDecibel]);

  return (
    <View
      style={{
        height: 60,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        width: "100%",
        marginBottom: 20,
      }}
    >
      {waveformHeights.map((height, index) => (
        <View
          key={index}
          style={{
            width: 4,
            height: Math.max(4, height * 2),
            backgroundColor: "#007AFF",
            borderRadius: 2,
          }}
        />
      ))}
    </View>
  );
}`,
        listItems: [
          "**Normalization:** Raw decibel values range from -60 (silence) to 0 (max). The formula maps this cleanly into a `0.0` to `1.0` scale.",
          "**The Buffer Array:** Pushing into an array and using `.shift()` caps it at 50 bars, creating that infinite scrolling illusion.",
          "**Organic Variation:** Multiplying by a small random range produces the subtle flickering animation found in modern voice message layouts.",
        ],
      },
      {
        id: "mainApp",
        title: "6. Stitching It Together in the UI",
        content:
          "Because we isolated our logic and visuals into clean subsystems, your master implementation layout remains simple, beautiful, and maintainable.",
        codeSnippet: `import { Text, TouchableOpacity, View } from "react-native";
import useAudioRecorderHook from "./useAudioRecorderHook";
import WaveformDisplay from "./waveForm";

export default function AudioRecorderWithWaveform() {
  const {
    recordingInProgress,
    currentDecibel,
    startOrStopRecording,
    latestDecibel,
  } = useAudioRecorderHook();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ marginBottom: 20, fontSize: 18, fontWeight: "bold" }}>
        Expo-Audio/WaveForm
      </Text>

      <WaveformDisplay
        recordingInProgress={recordingInProgress}
        latestDecibel={latestDecibel}
      />

      {currentDecibel != null && (
        <Text style={{ marginBottom: 10 }}>
          {currentDecibel.toFixed(1)} dB
        </Text>
      )}

      <TouchableOpacity
        onPress={startOrStopRecording}
        style={{
          padding: 10,
          backgroundColor: recordingInProgress ? "#FF3B30" : "#007AFF",
          borderRadius: 6,
        }}
      >
        <Text style={{ color: "white" }}>
          {recordingInProgress ? "Stop" : "Record"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}`,
      },
      {
        id: "whyThisWorks",
        title: "7. Why This Architecture Wins",
        listItems: [
          "**Separation of Concerns:** The engine hook, visual components, and dashboard maintain cleanly defined boundaries.",
          "**No Laggy Overhead:** Relying on references for high-frequency polling streams leaves user frames fully fluid.",
          "**Future-Proof Execution:** Migrating to modern framework modules frees you from deprecation errors completely.",
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((study) => study.slug);
}
