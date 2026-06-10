import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Animated,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const placeholders = [
  "I don't know what to do after 12th...",
  "Everyone has a plan except me...",
  "My parents want engineering but I hate it...",
  "I feel so lost and confused right now...",
  "I failed and I don't know how to face anyone...",
];

const encouragements = [
  { min: 1,   msg: "🌱 It's okay to start small...", color: "#86efac" },
  { min: 20,  msg: "💙 You're opening up. That takes courage.", color: "#93c5fd" },
  { min: 50,  msg: "🌸 Let it all out. No judgment here.", color: "#f9a8d4" },
  { min: 100, msg: "🌟 Thank you for trusting this space.", color: "#fde68a" },
];

const breatheSteps = ["Breathe in...", "Hold...", "Breathe out..."];

const moods = [
  { emoji: "😔", label: "Sad" },
  { emoji: "😰", label: "Anxious" },
  { emoji: "🥱", label: "Tired" },
  { emoji: "🤯", label: "Stressed" },
  { emoji: "😡", label: "Angry" },
  { emoji: "🥺", label: "Lonely" },
  { emoji: "🤔", label: "Confused" },
  { emoji: "🫠", label: "Overwhelmed" },
  { emoji: "😶", label: "Numb" },
];

const affirmations = [
  "You are not behind. You are on your own path. 🌿",
  "Confusion is the beginning of clarity. Keep going. 💙",
  "One step at a time is still moving forward. 🌸",
  "You don't need to have it all figured out right now. 🤍",
  "Feeling lost just means you're about to find something real. 🌟",
  "Your story isn't over. It's just getting started. 💜",
  "The fact that you care this much? That's your superpower. ✨",
];

const guidanceTopics = [
  {
    emoji: "🎓",
    title: "After 12th — Science",
    desc: "Engineering, Medicine, Pure Sciences, Research & more",
    color: "#4f1d96",
    paths: [
      "🏥 MBBS / BDS — Medicine & Dentistry via NEET",
      "💻 B.Tech / BE — Engineering via JEE",
      "🔬 B.Sc — Physics, Chemistry, Maths, Biology",
      "✈️ B.Sc Aviation / Pilot Training",
      "🌿 B.Sc Agriculture / Forestry",
      "💊 B.Pharm — Pharmacy",
      "🧬 Biotech / Bioinformatics",
      "📐 B.Arch — Architecture via NATA",
    ],
  },
  {
    emoji: "📊",
    title: "After 12th — Commerce",
    desc: "Finance, Business, Law, CA & more",
    color: "#0e4d6e",
    paths: [
      "📈 B.Com / B.Com Hons — Commerce",
      "🏦 CA — Chartered Accountancy (ICAI)",
      "💼 BBA / BBM — Business Administration",
      "⚖️ BA LLB / BBA LLB — Law",
      "📉 Economics Hons — Delhi University & more",
      "🌐 BMS — Management Studies",
      "📋 CS — Company Secretary (ICSI)",
      "🏨 BHM — Hotel Management",
    ],
  },
  {
    emoji: "🎨",
    title: "After 12th — Arts / Humanities",
    desc: "Design, Media, Psychology, Teaching & more",
    color: "#7c2d6b",
    paths: [
      "🖌️ BFA / B.Des — Fine Arts & Design",
      "📰 BA Journalism / Mass Communication",
      "🧠 BA Psychology — Mental Health & Research",
      "🌍 BA Political Science / Sociology",
      "🎬 Film & Media Studies",
      "📚 BA English / Literature",
      "👩‍🏫 B.Ed — Teaching & Education",
      "🗣️ BA Foreign Languages — French, German, Spanish",
    ],
  },
  {
    emoji: "💡",
    title: "Skill-Based Paths",
    desc: "No degree needed — just start today",
    color: "#1e3a5f",
    paths: [
      "🎨 UI/UX & Graphic Design — Figma, Canva",
      "💻 Web Dev / Coding — Internshala, freeCodeCamp",
      "📱 Digital Marketing & SEO",
      "🎥 Content Creation / Video Editing",
      "🤖 AI & Data Science — Google, Coursera",
      "📸 Photography & Videography",
      "✍️ Freelance Writing & Copywriting",
      "📦 E-commerce & Dropshipping",
    ],
  },
];

function HomeScreen({ onNavigate }) {
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.moonIcon}>🌙</Text>
      <Text style={styles.mainTitle}>Hey, student 👋</Text>
      <Text style={styles.subTitle}>Whatever you're feeling right now—this is a safe space.</Text>
      <TouchableOpacity style={styles.menuCardActive} onPress={() => onNavigate("mood")}>
        <Text style={styles.menuCardTitle}>💜 Vent Freely</Text>
        <Text style={styles.menuCardSub}>Say what's on your mind today anonymously</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuCardActive} onPress={() => onNavigate("guidance")}>
        <Text style={styles.menuCardTitle}>📚 Get Guidance</Text>
        <Text style={styles.menuCardSub}>Career paths, next steps & resources</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuCardActive} onPress={() => onNavigate("journal")}>
        <Text style={styles.menuCardTitle}>📓 My Journal</Text>
        <Text style={styles.menuCardSub}>Keep your personal private thoughts</Text>
      </TouchableOpacity>
    </View>
  );
}

function MoodPickerScreen({ onNavigate }) {
  const [selectedMood, setSelectedMood] = useState(null);
  return (
    <View style={styles.centerContainer}>
      <Text style={styles.mainTitle}>How are you feeling?</Text>
      <Text style={styles.subTitle}>Select a mood to start venting.</Text>
      <View style={styles.moodGrid}>
        {moods.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.moodItem, selectedMood === index && styles.moodItemSelected]}
            onPress={() => setSelectedMood(index)}
          >
            <Text style={styles.moodEmoji}>{item.emoji}</Text>
            <Text style={styles.moodLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.backActionButton} onPress={() => onNavigate("home")}>
          <Text style={styles.backActionText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.continueButton, selectedMood === null && styles.continueButtonDisabled]}
          disabled={selectedMood === null}
          onPress={() => onNavigate("vent")}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function VentScreen({ onNavigate }) {
  const [text, setText] = useState("");
  const [phIndex, setPhIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [breatheStep, setBreatheStep] = useState(0);
  const [showBreathe, setShowBreathe] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const encouragement = [...encouragements].reverse().find(e => wordCount >= e.min);
  useEffect(() => {
    const ph = setInterval(() => setPhIndex(i => (i + 1) % placeholders.length), 3200);
    return () => clearInterval(ph);
  }, []);
  useEffect(() => {
    let t;
    if (showBreathe) t = setInterval(() => setBreatheStep(s => (s + 1) % 3), 3000);
    return () => { if (t) clearInterval(t); };
  }, [showBreathe]);
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      <View style={styles.fullWidth}>
        <TouchableOpacity style={styles.backButton} onPress={() => onNavigate("mood")}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.moonIcon}>🌙</Text>
        <Text style={styles.mainTitle}>This is your safe space</Text>
        <Text style={styles.subTitle}>{"Write what's weighing on your heart.\nNo one is watching. No one will judge. 🤍"}</Text>
      </View>
      <View style={[styles.inputWrapper, focused && styles.inputWrapperFocused]}>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={7}
          textAlignVertical="top"
          value={text}
          onChangeText={(val) => setText(val.slice(0, 1000))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholders[phIndex]}
          placeholderTextColor="#3d4f6b"
        />
        <View style={styles.counterRow}>
          <Text style={styles.counterText}>{wordCount} {wordCount === 1 ? "word" : "words"}</Text>
          <Text style={[styles.counterText, charCount > 850 && { color: "#f87171" }]}>{charCount} / 1000</Text>
        </View>
      </View>
      <View style={styles.encouragementWrapper}>
        {encouragement && text.length > 0 && (
          <View style={[styles.encouragementBox, { borderColor: encouragement.color + "30", borderLeftColor: encouragement.color }]}>
            <Text style={[styles.encouragementText, { color: encouragement.color }]}>{encouragement.msg}</Text>
          </View>
        )}
      </View>
      {text.length === 0 && (
        <View style={styles.fullWidth}>
          <Text style={styles.chipHeading}>Not sure where to start?</Text>
          <View style={styles.chipContainer}>
            {["I feel lost after 12th...","My parents don't understand me...","I don't know my passion...","Everyone else seems sorted...","I'm scared of the future..."].map((chip, i) => (
              <TouchableOpacity key={i} style={styles.chip} onPress={() => setText(chip)}>
                <Text style={styles.chipText}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
      <View style={styles.fullWidth}>
        {!showBreathe ? (
          <TouchableOpacity onPress={() => setShowBreathe(true)} style={styles.breatheTrigger}>
            <Text style={styles.breatheTriggerText}>🫧 Feeling overwhelmed? Try a quick breathe</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.breatheCard}>
            <Text style={styles.breatheStepText}>{breatheSteps[breatheStep]}</Text>
            <TouchableOpacity onPress={() => setShowBreathe(false)} style={styles.breatheClose}>
              <Text style={styles.breatheCloseText}>✕ close</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <View style={[styles.fullWidth, { marginTop: 10 }]}>
        {text.trim().length > 3 ? (
          <TouchableOpacity activeOpacity={0.9} onPress={() => onNavigate("response")}>
            <LinearGradient colors={["#4f1d96","#7c3aed","#9d4edd"]} start={{ x:0, y:0 }} end={{ x:1, y:1 }} style={styles.submitButtonActive}>
              <Text style={styles.submitTextActive}>I'm ready — hear me 💜</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <View style={styles.submitButtonDisabled}>
            <Text style={styles.submitTextDisabled}>Start writing...</Text>
          </View>
        )}
      </View>
      <Text style={styles.footnote}>🔒 Anonymous · Private · Safe</Text>
    </ScrollView>
  );
}

function ResponseScreen({ onNavigate }) {
  const [affIndex] = useState(() => Math.floor(Math.random() * affirmations.length));
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();
  }, []);
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Animated.View style={[styles.responseContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.responseBigEmoji}>💜</Text>
        <Text style={styles.responseTitle}>We hear you.</Text>
        <Text style={styles.responseSubtitle}>{"Thank you for being brave enough to say it out loud.\nThat took courage. 🤍"}</Text>
        <View style={styles.affirmationCard}>
          <Text style={styles.affirmationLabel}>✨ A reminder for you</Text>
          <Text style={styles.affirmationText}>{affirmations[affIndex]}</Text>
        </View>
        <View style={styles.responseSection}>
          <Text style={styles.responseSectionTitle}>What might help right now</Text>
          <View style={styles.helpCard}>
            <Text style={styles.helpEmoji}>🫧</Text>
            <View style={styles.helpCardText}>
              <Text style={styles.helpCardTitle}>Take a breath</Text>
              <Text style={styles.helpCardDesc}>Even 3 slow breaths can reset your nervous system.</Text>
            </View>
          </View>
          <View style={styles.helpCard}>
            <Text style={styles.helpEmoji}>📓</Text>
            <View style={styles.helpCardText}>
              <Text style={styles.helpCardTitle}>Write it down</Text>
              <Text style={styles.helpCardDesc}>Journaling helps you process what's heavy inside.</Text>
            </View>
          </View>
          <View style={styles.helpCard}>
            <Text style={styles.helpEmoji}>🌿</Text>
            <View style={styles.helpCardText}>
              <Text style={styles.helpCardTitle}>Step outside</Text>
              <Text style={styles.helpCardDesc}>Even 5 minutes of fresh air shifts your perspective.</Text>
            </View>
          </View>
          <View style={styles.helpCard}>
            <Text style={styles.helpEmoji}>🤝</Text>
            <View style={styles.helpCardText}>
              <Text style={styles.helpCardTitle}>Talk to someone</Text>
              <Text style={styles.helpCardDesc}>A friend, sibling, or anyone you trust. You don't have to carry this alone.</Text>
            </View>
          </View>
        </View>
        <View style={styles.crisisNote}>
          <Text style={styles.crisisNoteText}>{"If things ever feel too heavy, iCall India is here 📞\n"}<Text style={styles.crisisNoteNumber}>9152987821</Text>{" — free, confidential, student-friendly."}</Text>
        </View>
        <TouchableOpacity onPress={() => onNavigate("journal")} style={{ width: "100%", maxWidth: 360, marginBottom: 12 }}>
          <LinearGradient colors={["#1e1b4b","#2d2070"]} style={styles.responseSecondaryBtn}>
            <Text style={styles.responseSecondaryBtnText}>📓 Write in my Journal</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.responseHomeBtn} onPress={() => onNavigate("home")}>
          <Text style={styles.responseHomeBtnText}>← Back to Home</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

function JournalScreen({ onNavigate }) {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const [view, setView] = useState("write");
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const saveEntry = () => {
    if (text.trim().length < 3) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setEntries(prev => [{ text: text.trim(), date: dateStr, time: timeStr, id: Date.now() }, ...prev]);
    setText("");
    setView("entries");
  };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      <View style={styles.fullWidth}>
        <TouchableOpacity style={styles.backButton} onPress={() => onNavigate("home")}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.moonIcon}>📓</Text>
        <Text style={styles.mainTitle}>My Journal</Text>
        <Text style={styles.subTitle}>Your private space. Only you can see this. 🔒</Text>
      </View>
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, view === "write" && styles.tabActive]} onPress={() => setView("write")}>
          <Text style={[styles.tabText, view === "write" && styles.tabTextActive]}>✏️ Write</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, view === "entries" && styles.tabActive]} onPress={() => setView("entries")}>
          <Text style={[styles.tabText, view === "entries" && styles.tabTextActive]}>{"📋 Entries" + (entries.length > 0 ? " (" + entries.length + ")" : "")}</Text>
        </TouchableOpacity>
      </View>
      {view === "write" ? (
        <View style={styles.fullWidth}>
          <View style={[styles.inputWrapper, focused && styles.inputWrapperFocused]}>
            <TextInput
              style={[styles.textarea, { height: 180 }]}
              multiline
              textAlignVertical="top"
              value={text}
              onChangeText={(val) => setText(val.slice(0, 2000))}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="What's on your mind today..."
              placeholderTextColor="#3d4f6b"
            />
            <View style={styles.counterRow}>
              <Text style={styles.counterText}>{wordCount} {wordCount === 1 ? "word" : "words"}</Text>
              <Text style={styles.counterText}>{text.length} / 2000</Text>
            </View>
          </View>
          {text.trim().length > 3 ? (
            <TouchableOpacity activeOpacity={0.9} onPress={saveEntry}>
              <LinearGradient colors={["#4f1d96","#7c3aed","#9d4edd"]} start={{ x:0, y:0 }} end={{ x:1, y:1 }} style={styles.submitButtonActive}>
                <Text style={styles.submitTextActive}>Save Entry 💜</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <View style={styles.submitButtonDisabled}>
              <Text style={styles.submitTextDisabled}>Start writing to save...</Text>
            </View>
          )}
          <Text style={[styles.footnote, { marginTop: 14 }]}>🔒 Saved locally · Private · Only visible to you</Text>
        </View>
      ) : (
        <View style={styles.fullWidth}>
          {entries.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateEmoji}>🌙</Text>
              <Text style={styles.emptyStateText}>{"No entries yet. Start writing your first one!"}</Text>
              <TouchableOpacity onPress={() => setView("write")} style={styles.emptyStateBtn}>
                <Text style={styles.emptyStateBtnText}>Write now →</Text>
              </TouchableOpacity>
            </View>
          ) : (
            entries.map((entry) => (
              <View key={entry.id} style={styles.journalEntry}>
                <View style={styles.journalEntryHeader}>
                  <Text style={styles.journalEntryDate}>{entry.date}</Text>
                  <Text style={styles.journalEntryTime}>{entry.time}</Text>
                </View>
                <Text style={styles.journalEntryText} numberOfLines={4}>{entry.text}</Text>
              </View>
            ))
          )}
        </View>
      )}
    </ScrollView>
  );
}

function GuidanceScreen({ onNavigate }) {
  const [expanded, setExpanded] = useState(null);
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.fullWidth}>
        <TouchableOpacity style={styles.backButton} onPress={() => onNavigate("home")}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.moonIcon}>📚</Text>
        <Text style={styles.mainTitle}>Get Guidance</Text>
        <Text style={styles.subTitle}>{"You don't need to have it all figured out.\nHere are real paths you can take. 🌿"}</Text>
      </View>
      <View style={styles.fullWidth}>
        {guidanceTopics.map((topic, index) => (
          <View key={index} style={styles.guidanceCard}>
            <TouchableOpacity style={styles.guidanceCardHeader} onPress={() => setExpanded(expanded === index ? null : index)} activeOpacity={0.8}>
              <View style={styles.guidanceCardLeft}>
                <Text style={styles.guidanceEmoji}>{topic.emoji}</Text>
                <View>
                  <Text style={styles.guidanceTitle}>{topic.title}</Text>
                  <Text style={styles.guidanceDesc}>{topic.desc}</Text>
                </View>
              </View>
              <Text style={styles.guidanceChevron}>{expanded === index ? "▲" : "▼"}</Text>
            </TouchableOpacity>
            {expanded === index && (
              <View style={styles.guidancePaths}>
                {topic.paths.map((path, i) => (
                  <View key={i} style={styles.guidancePathItem}>
                    <Text style={styles.guidancePathText}>{path}</Text>
                  </View>
                ))}
                <Text style={styles.guidanceNote}>💡 Research each path — eligibility, entrance exams, and colleges vary.</Text>
              </View>
            )}
          </View>
        ))}
      </View>
      <View style={[styles.fullWidth, { marginTop: 10 }]}>
        <View style={styles.guidanceTipCard}>
          <Text style={styles.guidanceTipTitle}>🧭 Not sure which path?</Text>
          <Text style={styles.guidanceTipText}>That's completely okay. Many students take a gap year, explore skills online, or start small. Your path doesn't need a label right now.</Text>
        </View>
      </View>
      <TouchableOpacity style={[styles.menuCardActive, { marginTop: 18, maxWidth: 360, width: "100%" }]} onPress={() => onNavigate("mood")}>
        <Text style={styles.menuCardTitle}>💜 Need to vent first?</Text>
        <Text style={styles.menuCardSub}>Sometimes you just need to say it out loud.</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("home");
  return (
    <LinearGradient colors={["#0a0718","#110d2e","#0c1a2e"]} locations={[0,0.4,1]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={StyleSheet.absoluteFill}>
        <View style={styles.aurora1} />
        <View style={styles.aurora2} />
      </View>
      <SafeAreaView style={{ flex: 1 }}>
        {currentScreen === "home"     && <HomeScreen onNavigate={setCurrentScreen} />}
        {currentScreen === "mood"     && <MoodPickerScreen onNavigate={setCurrentScreen} />}
        {currentScreen === "vent"     && <VentScreen onNavigate={setCurrentScreen} />}
        {currentScreen === "response" && <ResponseScreen onNavigate={setCurrentScreen} />}
        {currentScreen === "journal"  && <JournalScreen onNavigate={setCurrentScreen} />}
        {currentScreen === "guidance" && <GuidanceScreen onNavigate={setCurrentScreen} />}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, padding: 22, justifyContent: "center", alignItems: "center" },
  scrollContent: { paddingHorizontal: 22, paddingTop: 20, paddingBottom: 36, alignItems: "center" },
  fullWidth: { width: "100%", maxWidth: 400 },
  aurora1: { position: "absolute", width: 400, height: 400, borderRadius: 200, backgroundColor: "#4f1d96", opacity: 0.15, top: "-10%", left: "-15%" },
  aurora2: { position: "absolute", width: 350, height: 350, borderRadius: 175, backgroundColor: "#0e4d6e", opacity: 0.15, bottom: "5%", right: "-10%" },
  moonIcon: { fontSize: 44, marginBottom: 12, textAlign: "center" },
  mainTitle: { color: "white", fontSize: 23, fontWeight: "bold", textAlign: "center", letterSpacing: -0.3, marginBottom: 8 },
  subTitle: { color: "#64748b", fontSize: 13.5, textAlign: "center", lineHeight: 20, marginBottom: 28 },
  menuCardActive: { width: "100%", maxWidth: 360, backgroundColor: "#1e1b4b", borderColor: "#4c1d95", borderWidth: 1, padding: 20, borderRadius: 20, marginBottom: 16 },
  menuCardTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  menuCardSub: { color: "#a5b4fc", fontSize: 12, marginTop: 4 },
  moodGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 12, width: "100%", maxWidth: 360, marginBottom: 30 },
  moodItem: { width: "29%", backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)", borderWidth: 1, borderRadius: 16, padding: 14, alignItems: "center" },
  moodItemSelected: { borderColor: "#7c3aed", backgroundColor: "rgba(124,58,237,0.15)" },
  moodEmoji: { fontSize: 28, marginBottom: 4 },
  moodLabel: { color: "#94a3b8", fontSize: 12, fontWeight: "500" },
  actionRow: { flexDirection: "row", gap: 12, width: "100%", maxWidth: 360 },
  backActionButton: { padding: 16, borderRadius: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)", alignItems: "center", width: 90 },
  backActionText: { color: "#64748b", fontWeight: "600" },
  continueButton: { flex: 1, backgroundColor: "#7c3aed", padding: 16, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  continueButtonDisabled: { backgroundColor: "rgba(255,255,255,0.04)", opacity: 0.5 },
  continueButtonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  backButton: { alignSelf: "flex-start", backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.09)", borderWidth: 1, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 16, marginBottom: 20 },
  backButtonText: { color: "#64748b", fontSize: 13 },
  headerContainer: { width: "100%", alignItems: "center", marginBottom: 20 },
  inputWrapper: { width: "100%", maxWidth: 400, backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)", borderWidth: 1.5, borderRadius: 24, padding: 20, marginBottom: 14 },
  inputWrapperFocused: { borderColor: "rgba(167,139,250,0.45)", backgroundColor: "rgba(99,60,180,0.06)" },
  textarea: { color: "#e2e8f0", fontSize: 15.5, lineHeight: 24, height: 140 },
  counterRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 6, paddingTop: 10, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.05)" },
  counterText: { color: "#2d3f57", fontSize: 11 },
  encouragementWrapper: { width: "100%", maxWidth: 400, minHeight: 44, marginBottom: 10 },
  encouragementBox: { backgroundColor: "rgba(255,255,255,0.03)", borderWidth: 1, borderLeftWidth: 3, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 },
  encouragementText: { fontSize: 13, fontStyle: "italic" },
  chipHeading: { color: "#2d3f57", fontSize: 11.5, marginBottom: 10, textTransform: "uppercase" },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 22 },
  chip: { backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.09)", borderWidth: 1, borderRadius: 20, paddingVertical: 7, paddingHorizontal: 13 },
  chipText: { color: "#475569", fontSize: 12 },
  breatheTrigger: { paddingVertical: 4, marginBottom: 20 },
  breatheTriggerText: { color: "#334155", fontSize: 12, fontStyle: "italic" },
  breatheCard: { backgroundColor: "rgba(96,165,250,0.06)", borderColor: "rgba(96,165,250,0.15)", borderWidth: 1, borderRadius: 16, padding: 14, alignItems: "center", marginBottom: 20 },
  breatheStepText: { color: "#93c5fd", fontSize: 15, fontStyle: "italic" },
  breatheClose: { marginTop: 8 },
  breatheCloseText: { color: "#334155", fontSize: 11 },
  submitButtonActive: { width: "100%", padding: 18, borderRadius: 20, alignItems: "center" },
  submitTextActive: { color: "white", fontSize: 16, fontWeight: "bold" },
  submitButtonDisabled: { width: "100%", padding: 18, backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.07)", borderWidth: 1, borderRadius: 20, alignItems: "center" },
  submitTextDisabled: { color: "#2d3f57", fontSize: 16, fontWeight: "bold" },
  footnote: { color: "#1e2d3d", fontSize: 11, textAlign: "center", marginTop: 16 },
  responseContainer: { width: "100%", maxWidth: 400, alignItems: "center" },
  responseBigEmoji: { fontSize: 60, marginBottom: 16, textAlign: "center" },
  responseTitle: { color: "white", fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  responseSubtitle: { color: "#64748b", fontSize: 14, textAlign: "center", lineHeight: 22, marginBottom: 28 },
  affirmationCard: { width: "100%", backgroundColor: "rgba(124,58,237,0.12)", borderColor: "rgba(124,58,237,0.3)", borderWidth: 1, borderRadius: 20, padding: 20, marginBottom: 28 },
  affirmationLabel: { color: "#a78bfa", fontSize: 11, fontWeight: "600", textTransform: "uppercase", marginBottom: 10, letterSpacing: 0.5 },
  affirmationText: { color: "#e2e8f0", fontSize: 16, fontStyle: "italic", lineHeight: 26, textAlign: "center" },
  responseSection: { width: "100%", marginBottom: 24 },
  responseSectionTitle: { color: "#475569", fontSize: 11.5, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 14 },
  helpCard: { flexDirection: "row", alignItems: "flex-start", backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)", borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 10, gap: 14 },
  helpEmoji: { fontSize: 26 },
  helpCardText: { flex: 1 },
  helpCardTitle: { color: "white", fontSize: 14, fontWeight: "600", marginBottom: 4 },
  helpCardDesc: { color: "#64748b", fontSize: 12.5, lineHeight: 18 },
  crisisNote: { width: "100%", backgroundColor: "rgba(248,113,113,0.06)", borderColor: "rgba(248,113,113,0.15)", borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 24 },
  crisisNoteText: { color: "#94a3b8", fontSize: 12.5, textAlign: "center", lineHeight: 20 },
  crisisNoteNumber: { color: "#f87171", fontWeight: "bold", fontSize: 14 },
  responseSecondaryBtn: { width: "100%", padding: 17, borderRadius: 18, alignItems: "center", marginBottom: 12 },
  responseSecondaryBtnText: { color: "white", fontSize: 15, fontWeight: "bold" },
  responseHomeBtn: { width: "100%", padding: 17, backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", borderWidth: 1, borderRadius: 18, alignItems: "center" },
  responseHomeBtnText: { color: "#64748b", fontSize: 15, fontWeight: "600" },
  tabRow: { flexDirection: "row", width: "100%", maxWidth: 400, marginBottom: 20, backgroundColor: "rgba(255,255,255,0.03)", borderRadius: 16, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 14 },
  tabActive: { backgroundColor: "#1e1b4b" },
  tabText: { color: "#475569", fontSize: 13, fontWeight: "600" },
  tabTextActive: { color: "white" },
  journalEntry: { backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)", borderWidth: 1, borderRadius: 18, padding: 18, marginBottom: 12 },
  journalEntryHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  journalEntryDate: { color: "#7c3aed", fontSize: 12, fontWeight: "600" },
  journalEntryTime: { color: "#334155", fontSize: 12 },
  journalEntryText: { color: "#94a3b8", fontSize: 13.5, lineHeight: 22 },
  emptyState: { alignItems: "center", paddingVertical: 40 },
  emptyStateEmoji: { fontSize: 48, marginBottom: 14 },
  emptyStateText: { color: "#334155", fontSize: 14, textAlign: "center", lineHeight: 22, marginBottom: 20 },
  emptyStateBtn: { backgroundColor: "#1e1b4b", borderColor: "#4c1d95", borderWidth: 1, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 28 },
  emptyStateBtnText: { color: "#a5b4fc", fontWeight: "600", fontSize: 14 },
  guidanceCard: { width: "100%", backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)", borderWidth: 1, borderRadius: 20, marginBottom: 14, overflow: "hidden" },
  guidanceCardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 18 },
  guidanceCardLeft: { flexDirection: "row", alignItems: "center", gap: 14, flex: 1 },
  guidanceEmoji: { fontSize: 28 },
  guidanceTitle: { color: "white", fontSize: 15, fontWeight: "bold", marginBottom: 3 },
  guidanceDesc: { color: "#475569", fontSize: 12 },
  guidanceChevron: { color: "#475569", fontSize: 12 },
  guidancePaths: { borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.06)", paddingHorizontal: 18, paddingBottom: 16, paddingTop: 12 },
  guidancePathItem: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.04)" },
  guidancePathText: { color: "#94a3b8", fontSize: 13.5, lineHeight: 20 },
  guidanceNote: { color: "#334155", fontSize: 12, marginTop: 14, fontStyle: "italic" },
  guidanceTipCard: { backgroundColor: "rgba(14,77,110,0.2)", borderColor: "rgba(14,77,110,0.3)", borderWidth: 1, borderRadius: 18, padding: 18, marginBottom: 4 },
  guidanceTipTitle: { color: "#93c5fd", fontSize: 14, fontWeight: "bold", marginBottom: 8 },
  guidanceTipText: { color: "#64748b", fontSize: 13, lineHeight: 20 },
});