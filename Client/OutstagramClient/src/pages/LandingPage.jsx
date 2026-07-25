import { useState } from "react"
import { useNavigate } from "react-router"
import styles from "./LandingPage.module.css"


const LOGIN_API_URL = "http://localhost:8080/api/auth/login"


// 로그인
export default function LandingPage() {
    const [userid, setUserid] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e, navigate) => {
        e.preventDefault()
        if (!userid.trim() || !password.trim()) {
            setError("아이디와 비밀번호를 입력해주세요")
            return
        }

        try {
            setLoading(true)
            setError("")

            const response = await fetch(LOGIN_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ userid, password })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "로그인에 실패했습니다")
            }

            // 토큰 저장, 메인 페이지 이동 
            localStorage.setItem("token", data.token)
            localStorage.setItem("userid", data.user.id)
            // alert("로그인 성공")
            navigate("/main", { replace: true })
        } catch (error) {
            console.error(error)
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    // 회원가입 작성
    const signupClick = () => {
        navigate("/signup")
    }



    return (
        <main className={styles.page}>
            <h1 className={styles.logo}><strong>Outstargram</strong></h1>

            {/* 아이디 비밀번호 입력창 */}
            <form className={styles.form} onSubmit={e => handleSubmit(e, navigate)}>
                <div>
                    <input id="userid" type="text" placeholder="아이디를 입력하세요" value={userid}
                        onChange={(e) => setUserid(e.target.value)} />
                </div>
                <div>
                    <input id="password" type="password" placeholder="비밀번호를 입력하세요" value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                </div>

                {/* 로그인, 회원가입 버튼 */}
                <div className={styles.buttons}>
                    <button type="submit" disabled={loading}>{loading ? "로그인 중..." : "로그인"}</button>
                    <button type="button" className={styles.signupButton} onClick={signupClick} >회원가입</button>
                </div>
            </form>

            {error && <p className={styles.errorMessage}>{error}</p>}

        </main>
    )
}
