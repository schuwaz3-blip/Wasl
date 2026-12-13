import { useRef, useState } from "react";
import { Modal, Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import {
  AppText,
  OptionRow,
  RoundButton,
  Screen,
  useScale,
} from "../../src/components/ui";
import { HeartIcon, PersonIcon, ThemeIcon } from "../../src/components/icons";
import { MotherIcon } from "../../src/components/MotherArt";
import { useAuth } from "../../src/lib/auth";
import { fonts, useTheme } from "../../src/theme";

function greeting(hour: number) {
  if (hour < 5) return "Peace be with you tonight";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Peace be with you tonight";
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

function MenuItem({
  label,
  onPress,
  last,
}: {
  label: string;
  onPress: () => void;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => ({
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: colors.glassBorder,
        opacity: pressed ? 0.7 : 1,
        borderBottomLeftRadius: last ? 16 : 0,
        borderBottomRightRadius: last ? 16 : 0,
      })}
    >
      <AppText>{label}</AppText>
    </Pressable>
  );
}

/** Profile button at the top left: shows the person's initials and opens a small menu. */
function ProfileButton() {
  const router = useRouter();
  const { colors, mode } = useTheme();
  const { session, name, isAdmin, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 20, y: 76 });
  const anchor = useRef<React.ComponentRef<typeof View>>(null);
  const show = () =>
    anchor.current
      ? anchor.current.measureInWindow(
          (x: number, y: number, _w: number, h: number) => {
            setPos({ x, y: y + h + 8 });
            setOpen(true);
          },
        )
      : setOpen(true);
  const short = session ? initials(name) : "";
  const close = () => setOpen(false);

  return (
    <>
      <View ref={anchor} collapsable={false}>
        <RoundButton
          accessibilityLabel="Profile"
          onPress={show}
          icon={
            short ? (
              <AppText
                style={{
                  fontFamily: fonts.bodyBold,
                  color: colors.accent,
                  fontSize: 15,
                }}
              >
                {short}
              </AppText>
            ) : (
              <PersonIcon color={colors.text} />
            )
          }
        />
      </View>
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <Pressable
          style={{ flex: 1 }}
          onPress={close}
          accessibilityLabel="Close menu"
        >
          <View style={{ position: "absolute", left: pos.x, top: pos.y }}>
            <View>
              <Pressable
                onPress={() => {}}
                style={{
                  alignSelf: "flex-start",
                  minWidth: 220,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: colors.glassBorder,
                  backgroundColor:
                    mode === "dark"
                      ? "rgba(11,27,77,0.96)"
                      : "rgba(255,255,255,0.97)",
                  shadowColor: "#000",
                  shadowOpacity: 0.25,
                  shadowRadius: 18,
                  shadowOffset: { width: 0, height: 8 },
                  elevation: 8,
                }}
              >
                <View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
                  <AppText variant="cardTitle" style={{ textAlign: "left" }}>
                    {session ? name || "Signed in" : "Guest"}
                  </AppText>
                  <AppText variant="small" style={{ textAlign: "left" }}>
                    {session
                      ? isAdmin
                        ? "Founder Â· Quran ID"
                        : "Signed in with Quran ID"
                      : "Not signed in"}
                  </AppText>
                </View>
                <MenuItem
                  label="Profile"
                  last={false}
                  onPress={() => {
                    close();
                    router.push("/me");
                  }}
                />
                {session ? (
                  <MenuItem
                    label="Sign out"
                    last
                    onPress={async () => {
                      close();
                      await signOut();
                      router.replace("/");
                    }}
                  />
                ) : (
                  <MenuItem
                    label="Sign in"
                    last
                    onPress={() => {
                      close();
                      router.push("/me");
                    }}
                  />
                )}
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

export default function Home() {
  const router = useRouter();
  const { toggle, colors } = useTheme();
  const { name } = useAuth();
  const { s } = useScale();
  const first = name.trim().split(/\s+/)[0];

  return (
    <Screen center tabs>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <ProfileButton />
        <RoundButton
          icon={<ThemeIcon color={colors.text} />}
          accessibilityLabel="Dark or light mode"
          onPress={toggle}
        />
      </View>
      <View style={{ marginBottom: 26 }}>
        <AppText
          variant="label"
          style={{ color: colors.accent, marginBottom: 6 }}
        >
          {`${greeting(new Date().getHours())}${first ? `, ${first}` : ""}`}
        </AppText>
        <AppText variant="heading">How are you today?</AppText>
      </View>
      <OptionRow
        icon={<HeartIcon color={colors.accent} size={26 * s} />}
        title="How are you feeling?"
        hint="Pick a feeling and find guidance"
        onPress={() => router.push("/feelings")}
      />
      <OptionRow
        icon={<MotherIcon color={colors.accent} size={28 * s} />}
        title="Motherhood"
        hint="Pregnancy to newborn, at your pace"
        onPress={() => router.push("/motherhood")}
      />
    </Screen>
  );
}
