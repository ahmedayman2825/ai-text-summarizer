import streamlit as st
import requests

API_URL ="https://outbid-sizzle-scandal.ngrok-free.dev"


st.set_page_config(page_title="AI Text Summarizer", page_icon="🤖", layout="centered")

st.title("🤖 AI Text Summarizer")
st.markdown("Powered by Llama 3.1 running locally")

tab1, tab2 = st.tabs(["📝 Summarize", "💬 Sentiment"])

# Tab 1 - Summarize
with tab1:
    text = st.text_area("Enter your text here:", height=200)
    col1, col2 = st.columns(2)
    with col1:
        sentences = st.slider("Number of sentences:", 1, 10, 3)
    with col2:
        language = st.selectbox("Summary language:", ["english", "arabic", "french", "spanish"])
    
    if st.button("Summarize 🚀", use_container_width=True):
        if text:
            with st.spinner("Summarizing..."):
                response = requests.post(f"{API_URL}/summarize", json={
                    "text": text,
                    "sentences": sentences,
                    "language": language
                })
                result = response.json()
                st.success("Done!")
                st.markdown("### Summary:")
                st.write(result["summary"])
                st.caption(f"Original length: {result['original_length']} characters")
        else:
            st.warning("Please enter some text!")

with tab2:
    text2 = st.text_area("Enter text to analyze:", height=200)
    
    if st.button("Analyze Sentiment 💬", use_container_width=True):
        if text2:
            with st.spinner("Analyzing..."):
                response = requests.post(f"{API_URL}/sentiment", json={"text": text2})
                result = response.json()
                sentiment = result["sentiment"]
                
                if sentiment == "positive":
                    st.success("😊 Positive")
                elif sentiment == "negative":
                    st.error("😞 Negative")
                else:
                    st.info("😐 Neutral")
        else:
            st.warning("Please enter some text!")