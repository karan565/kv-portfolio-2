import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { slideIn } from '../utils/motion';
import { send, sendHover } from '../assets';
import { contact, profile } from '../data';

const Contact = () => {
  const formRef = useRef();
  const [sendHovered, setSendHovered] = useState(false);
  const cfg = contact.emailjs || {};
  const emailConfigured = cfg.serviceId && cfg.templateId && cfg.publicKey;
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // EmailJS not configured yet -> open the visitor's mail app instead.
    if (!emailConfigured) {
      const subject = encodeURIComponent(`Message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setLoading(false);
      return;
    }

    emailjs
      .send(
        cfg.serviceId,
        cfg.templateId,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: contact.email,
          message: form.message,
        },
        cfg.publicKey
      )
      .then(
        () => {
          setLoading(false);
          alert('Thank you. I will get back to you as soon as possible.');

          setForm({
            name: '',
            email: '',
            message: '',
          });
        },
        (error) => {
          setLoading(false);
          console.log(error);
          alert('Something went wrong. Please try again.');
        }
      );
  };

  return (
    <div
      className="-mt-[8rem] xl:flex-row flex-col-reverse 
      flex gap-10 overflow-hidden">
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className="flex-[0.75] bg-jet p-8 rounded-2xl">
        <p className={styles.sectionSubText}>{contact.subTitle}</p>
        <h3 className={styles.sectionHeadTextLight}>{contact.title}</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-6 font-inter">
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-eerieBlack py-4 px-6
              placeholder:text-taupe
              text-timberWolf rounded-lg outline-none
              border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className="bg-eerieBlack py-4 px-6
              placeholder:text-taupe
              text-timberWolf rounded-lg outline-none
              border-none font-medium"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">
              Your Message
            </span>
            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What's your message?"
              className="bg-eerieBlack py-4 px-6
              placeholder:text-taupe
              text-timberWolf rounded-lg outline-none
              border-none font-medium resize-none"
            />
          </label>

          <button
            type="submit"
            className="live-demo flex justify-center sm:gap-4 
            gap-3 sm:text-[16px] text-[14px] text-timberWolf 
            font-semibold font-inter items-center py-5
            whitespace-nowrap sm:w-[130px] sm:h-[50px] 
            w-[100px] h-[45px] rounded-[10px] bg-night 
            hover:bg-battleGray hover:text-eerieBlack 
            transition duration-[0.2s] ease-in-out"
            onMouseOver={() => setSendHovered(true)}
            onMouseOut={() => setSendHovered(false)}>
            {loading ? 'Sending' : 'Send'}
            <img
              src={sendHovered ? sendHover : send}
              alt="send"
              className="sm:w-[26px] sm:h-[26px] 
              w-[23px] h-[23px] object-contain"
            />
          </button>
        </form>
      </motion.div>

      {contact.links && contact.links.length > 0 && (
        <motion.div
          variants={slideIn('right', 'tween', 0.2, 1)}
          className="flex-[0.5] flex flex-col gap-6 xl:justify-center p-8">
          {contact.links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              target={l.url.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="group">
              <p className="text-taupe tracking-wide font-medium font-inter sm:text-[13px] text-[12px] uppercase">
                {l.label}
              </p>
              <p className="text-timberWolf group-hover:text-taupe transition font-inter sm:text-[20px] text-[17px] font-medium tracking-normal break-all">
                {l.value}
              </p>
            </a>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default SectionWrapper(Contact, 'contact');
