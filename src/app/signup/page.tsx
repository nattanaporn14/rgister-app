"use client";
import { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";

const provinces = [
  "กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น",
  "จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย",
  "เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา",
  "นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์",
  "ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พะเยา","พระนครศรีอยุธยา",
  "พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต",
  "มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง",
  "ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร",
  "สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี",
  "สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย",
  "หนองบัวลำภู","อ่างทอง","อุดรธานี","อุทัยธานี","อุตรดิตถ์","อุบลราชธานี",
  "อำนาจเจริญ"
];

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [province, setProvince] = useState("");
  const [gender, setGender] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!email.includes("@")) newErrors.email = "กรุณากรอกอีเมลให้ถูกต้อง";
    if (password.length < 8 || !/[0-9]/.test(password) || !/[a-zA-Z]/.test(password))
      newErrors.password = "รหัสผ่านต้องมี 8 ตัวอักษรขึ้นไปและมีตัวเลขกับตัวอักษร";
    if (!firstName) newErrors.firstName = "กรุณากรอกชื่อ";
    if (!lastName) newErrors.lastName = "กรุณากรอกนามสกุล";
    if (!dob) newErrors.dob = "กรุณาเลือกวันเกิด";
    else {
      const birthDate = new Date(dob);
      if (birthDate > new Date() || birthDate.getFullYear() < 1900)
        newErrors.dob = "กรุณากรอกวันเกิดให้ถูกต้อง";
    }
    if (!address) newErrors.address = "กรุณากรอกที่อยู่";
    if (!provinces.includes(province)) newErrors.province = "กรุณาเลือกจังหวัดที่ถูกต้อง";
    if (!gender) newErrors.gender = "กรุณาเลือกเพศ";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = () => {
    if (validate()) {
      console.log({ email, password, firstName, lastName, dob, address, province, gender });
      alert("ลงทะเบียนสำเร็จ!");
    }
  };

  return (
    <Card sx={{ maxWidth: 500, margin: "auto", my: 4 }}>
      <CardContent>
        <Typography variant="h5" align="center" gutterBottom>
          Sign Up
        </Typography>
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
        />
        <TextField
          label="First Name"
          fullWidth
          margin="normal"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={!!errors.firstName}
          helperText={errors.firstName}
        />
        <TextField
          label="Last Name"
          fullWidth
          margin="normal"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          error={!!errors.lastName}
          helperText={errors.lastName}
        />
        <TextField
          label="Date of Birth"
          type="date"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          error={!!errors.dob}
          helperText={errors.dob}
        />
        <TextField
          label="Address"
          fullWidth
          margin="normal"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          error={!!errors.address}
          helperText={errors.address}
        />
        <TextField
          select
          label="Province"
          fullWidth
          margin="normal"
          value={province}
          onChange={(e) => setProvince(e.target.value)}
          error={!!errors.province}
          helperText={errors.province}
        >
          {provinces.map((p) => (
            <MenuItem key={p} value={p}>{p}</MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Gender"
          fullWidth
          margin="normal"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          error={!!errors.gender}
          helperText={errors.gender}
        >
          <MenuItem value="ชาย">ชาย</MenuItem>
          <MenuItem value="หญิง">หญิง</MenuItem>
          <MenuItem value="ไม่ระบุ">ไม่ระบุ</MenuItem>
        </TextField>
        <Button variant="contained" color="primary" fullWidth onClick={handleSignup} sx={{ mt: 2 }}>
          Sign Up
        </Button>
      </CardContent>
    </Card>
  );
}
