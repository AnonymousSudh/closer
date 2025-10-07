// components/MobileVerification.js

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { submitPhoneNumber } from "../redux/phoneSlice";
import { useSendOtpMutation } from "../redux/apiSlice";

const MobileVerification = () => {
	const [phone, setPhone] = useState("");
	const [countryCode, setCountryCode] = useState("+1");
	const dispatch = useDispatch();
	const [sendOtp, { isLoading }] = useSendOtpMutation();

	const handleSubmit = async (e) => {
		e.preventDefault();
		dispatch(submitPhoneNumber({ countryCode, phone }));

		// This API call uses RTK Query.
		await sendOtp({ countryCode, phone });
	};

	return (
		<form onSubmit={handleSubmit} style={{ width: 400, margin: "0 auto", padding: 48 }}>
			<h1>My mobile</h1>
			<p>
				Please enter your valid phone number. We will send you a 4-digit code to verify your account.
			</p>
			<div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
				<select
					value={countryCode}
					onChange={(e) => setCountryCode(e.target.value)}
					style={{ marginRight: 8 }}
				>
					<option value="+1">🇺🇸 +1</option>
					{/* Add other country codes as needed */}
				</select>
				<input
					type="tel"
					value={phone}
					onChange={(e) => setPhone(e.target.value)}
					placeholder="331 623 8413"
					required
					style={{ flex: 1, padding: 8 }}
				/>
			</div>
			<button type="submit" disabled={isLoading} style={{ background: "#ef5661", color: "#fff", padding: "12px 36px", borderRadius: 12, border: "none" }}>
				Continue
			</button>
		</form>
	);
};

export default MobileVerification;
