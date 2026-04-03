const questions = [
    {
        topic: "Data Communication",
        question: "Q1. What are the essential components of data communication?",
        options: [
            "A) Sender, Receiver, Medium",
            "B) Message, Sender, Receiver, Medium, Protocol",
            "C) Only Sender & Receiver",
            "D) Protocol & Medium"
        ],
        answer: 1,
        explanation: "Includes message, sender, receiver, transmission medium, and protocol."
    },
    {
        topic: "Data Communication",
        question: "Q2. Bandwidth is measured in:",
        options: [
            "A) Hertz",
            "B) Bits per second",
            "C) Bytes",
            "D) Volt"
        ],
        answer: 1,
        explanation: "Bandwidth represents data transfer rate (bps)."
    },
    {
        topic: "Data Communication",
        question: "Q3. Which transmission mode allows both directions simultaneously?",
        options: [
            "A) Simplex",
            "B) Half Duplex",
            "C) Full Duplex",
            "D) None"
        ],
        answer: 2,
        explanation: "Full duplex enables two-way communication at the same time."
    },
    {
        topic: "Data Communication",
        question: "Q4. Which factor does NOT affect data communication performance?",
        options: [
            "A) Bandwidth",
            "B) Delay",
            "C) Security",
            "D) Noise"
        ],
        answer: 2,
        explanation: "Performance = speed & reliability, not security."
    },
    {
        topic: "Data Communication",
        question: "Q5. In full duplex communication:",
        options: [
            "A) Data flows in one direction",
            "B) Data flows both directions simultaneously",
            "C) Data flows alternately",
            "D) No communication"
        ],
        answer: 1,
        explanation: "Full duplex allows simultaneous send/receive."
    },
    {
        topic: "Computer Networks",
        question: "Q6. Which topology uses a central device?",
        options: [
            "A) Bus",
            "B) Ring",
            "C) Star",
            "D) Mesh"
        ],
        answer: 2,
        explanation: "Star topology connects all nodes to a central hub/switch."
    },
    {
        topic: "Computer Networks",
        question: "Q7. Internet is an example of:",
        options: [
            "A) LAN",
            "B) WAN",
            "C) MAN",
            "D) PAN"
        ],
        answer: 1,
        explanation: "Internet is a global Wide Area Network."
    },
    {
        topic: "Computer Networks",
        question: "Q8. Which device connects different networks?",
        options: [
            "A) Switch",
            "B) Router",
            "C) Hub",
            "D) Bridge"
        ],
        answer: 1,
        explanation: "Router forwards data between networks."
    },
    {
        topic: "Computer Networks",
        question: "Q9. Which topology has highest fault tolerance?",
        options: [
            "A) Bus",
            "B) Star",
            "C) Ring",
            "D) Mesh"
        ],
        answer: 3,
        explanation: "Mesh has multiple paths, so failures don’t stop communication."
    },
    {
        topic: "Computer Networks",
        question: "Q10. Which device works at Data Link Layer?",
        options: [
            "A) Router",
            "B) Switch",
            "C) Hub",
            "D) Repeater"
        ],
        answer: 1,
        explanation: "Switch uses MAC addresses (Layer 2)."
    },
    {
        topic: "Data Link Layer",
        question: "Q11. Data Link Layer works with:",
        options: [
            "A) Bits",
            "B) Frames",
            "C) Packets",
            "D) Segments"
        ],
        answer: 1,
        explanation: "DLL encapsulates data into frames."
    },
    {
        topic: "Data Link Layer",
        question: "Q12. Which addressing is used in Data Link Layer?",
        options: [
            "A) IP Address",
            "B) MAC Address",
            "C) Port Address",
            "D) Logical Address"
        ],
        answer: 1,
        explanation: "MAC address is physical address used at this layer."
    },
    {
        topic: "Data Link Layer",
        question: "Q13. Error detection is done using:",
        options: [
            "A) HTTP",
            "B) CRC",
            "C) FTP",
            "D) SMTP"
        ],
        answer: 1,
        explanation: "CRC detects transmission errors."
    },
    {
        topic: "Data Link Layer",
        question: "Q14. MAC address is:",
        options: [
            "A) Logical and changeable",
            "B) Physical and fixed",
            "C) Temporary",
            "D) Virtual"
        ],
        answer: 1,
        explanation: "MAC is hardware-based and unique."
    },
    {
        topic: "Data Link Layer",
        question: "Q15. Which protocol is used for error detection at Data Link Layer?",
        options: [
            "A) ARP",
            "B) CRC",
            "C) TCP",
            "D) IP"
        ],
        answer: 1,
        explanation: "CRC detects transmission errors."
    },
    {
        topic: "Network Layer",
        question: "Q16. Network layer is responsible for:",
        options: [
            "A) Routing",
            "B) Error detection",
            "C) Encryption",
            "D) Compression"
        ],
        answer: 0,
        explanation: "It determines path for data transmission."
    },
    {
        topic: "Network Layer",
        question: "Q17. Which protocol works at Network Layer?",
        options: [
            "A) TCP",
            "B) UDP",
            "C) IP",
            "D) HTTP"
        ],
        answer: 2,
        explanation: "IP handles addressing and routing."
    },
    {
        topic: "Network Layer",
        question: "Q18. IP address version 4 uses:",
        options: [
            "A) 32 bits",
            "B) 64 bits",
            "C) 128 bits",
            "D) 16 bits"
        ],
        answer: 0,
        explanation: "IPv4 is 32-bit addressing."
    },
    {
        topic: "Network Layer",
        question: "Q19. Which protocol maps IP to MAC address?",
        options: [
            "A) DNS",
            "B) ARP",
            "C) FTP",
            "D) ICMP"
        ],
        answer: 1,
        explanation: "ARP converts IP → MAC."
    },
    {
        topic: "Network Layer",
        question: "Q20. Which protocol is used for error reporting?",
        options: [
            "A) TCP",
            "B) UDP",
            "C) ICMP",
            "D) HTTP"
        ],
        answer: 2,
        explanation: "ICMP sends error messages (e.g., ping)."
    },
    {
        topic: "Transport Layer",
        question: "Q21. Which protocol is connection-oriented?",
        options: [
            "A) UDP",
            "B) TCP",
            "C) IP",
            "D) HTTP"
        ],
        answer: 1,
        explanation: "TCP ensures reliable communication."
    },
    {
        topic: "Transport Layer",
        question: "Q22. Which protocol is faster but unreliable?",
        options: [
            "A) TCP",
            "B) UDP",
            "C) FTP",
            "D) SMTP"
        ],
        answer: 1,
        explanation: "UDP is fast but does not guarantee delivery."
    },
    {
        topic: "Transport Layer",
        question: "Q23. Port numbers are used in:",
        options: [
            "A) Network Layer",
            "B) Transport Layer",
            "C) Data Link Layer",
            "D) Physical Layer"
        ],
        answer: 1,
        explanation: "Ports identify applications/services."
    },
    {
        topic: "Transport Layer",
        question: "Q24. Which feature is provided by TCP but not UDP?",
        options: [
            "A) Speed",
            "B) Reliability",
            "C) Broadcasting",
            "D) Multicasting"
        ],
        answer: 1,
        explanation: "TCP ensures reliable delivery."
    },
    {
        topic: "Transport Layer",
        question: "Q25. Which port is used for HTTP?",
        options: [
            "A) 21",
            "B) 25",
            "C) 80",
            "D) 110"
        ],
        answer: 2,
        explanation: "HTTP uses port 80."
    },
    {
        topic: "Application Layer",
        question: "Q26. Which protocol is used for web browsing?",
        options: [
            "A) FTP",
            "B) HTTP",
            "C) SMTP",
            "D) SNMP"
        ],
        answer: 1,
        explanation: "HTTP is used to access websites."
    },
    {
        topic: "Application Layer",
        question: "Q27. Which protocol is used for email sending?",
        options: [
            "A) POP3",
            "B) IMAP",
            "C) SMTP",
            "D) FTP"
        ],
        answer: 2,
        explanation: "SMTP sends emails."
    },
    {
        topic: "Application Layer",
        question: "Q28. FTP is used for:",
        options: [
            "A) Browsing",
            "B) File transfer",
            "C) Email",
            "D) Security"
        ],
        answer: 1,
        explanation: "FTP transfers files between systems."
    },
    {
        topic: "Application Layer",
        question: "Q29. DNS is used for:",
        options: [
            "A) File transfer",
            "B) Name to IP conversion",
            "C) Email sending",
            "D) Encryption"
        ],
        answer: 1,
        explanation: "DNS resolves domain names into IP addresses."
    },
    {
        topic: "Application Layer",
        question: "Q30. Which protocol is secure version of HTTP?",
        options: [
            "A) FTP",
            "B) HTTPS",
            "C) SMTP",
            "D) TCP"
        ],
        answer: 1,
        explanation: "HTTPS uses encryption (SSL/TLS)."
    },
    {
        topic: "Wireless Networks",
        question: "Q31. Wi-Fi operates on which standard?",
        options: [
            "A) IEEE 802.3",
            "B) IEEE 802.11",
            "C) IEEE 802.5",
            "D) IEEE 802.16"
        ],
        answer: 1,
        explanation: "802.11 standard is for wireless LAN."
    },
    {
        topic: "Wireless Networks",
        question: "Q32. Bluetooth is used for:",
        options: [
            "A) Long distance",
            "B) Short-range communication",
            "C) Satellite communication",
            "D) Fiber optics"
        ],
        answer: 1,
        explanation: "Bluetooth works in short range."
    },
    {
        topic: "Wireless Networks",
        question: "Q33. Which frequency band is commonly used by Wi-Fi?",
        options: [
            "A) 1 GHz",
            "B) 2.4 GHz",
            "C) 10 GHz",
            "D) 100 MHz"
        ],
        answer: 1,
        explanation: "Wi-Fi commonly uses 2.4 GHz and 5 GHz."
    },
    {
        topic: "Wireless Networks",
        question: "Q34. Which wireless technology is used for short-range communication?",
        options: [
            "A) WiMAX",
            "B) Bluetooth",
            "C) Satellite",
            "D) 4G"
        ],
        answer: 1,
        explanation: "Bluetooth works in short distances."
    },
    {
        topic: "Cloud Computing",
        question: "Q35. Which cloud model is accessible to everyone?",
        options: [
            "A) Private",
            "B) Hybrid",
            "C) Public",
            "D) Community"
        ],
        answer: 2,
        explanation: "Public cloud is open for public use."
    },
    {
        topic: "Cloud Computing",
        question: "Q36. SaaS stands for:",
        options: [
            "A) Software as a Service",
            "B) Storage as a Service",
            "C) System as a Service",
            "D) Server as a Service"
        ],
        answer: 0,
        explanation: "SaaS provides software over internet."
    },
    {
        topic: "Cloud Computing",
        question: "Q37. Which is NOT a cloud service model?",
        options: [
            "A) IaaS",
            "B) PaaS",
            "C) SaaS",
            "D) LAN"
        ],
        answer: 3,
        explanation: "LAN is not a cloud model."
    },
    {
        topic: "Cloud Computing",
        question: "Q38. Which cloud model is shared by multiple users?",
        options: [
            "A) Private Cloud",
            "B) Public Cloud",
            "C) Hybrid Cloud",
            "D) Community Cloud"
        ],
        answer: 1,
        explanation: "Public cloud is shared over internet."
    },
    {
        topic: "Cloud Computing",
        question: "Q39. Which service model provides virtual machines?",
        options: [
            "A) SaaS",
            "B) PaaS",
            "C) IaaS",
            "D) DaaS"
        ],
        answer: 2,
        explanation: "IaaS provides infrastructure like VMs."
    },
    {
        topic: "Network Security",
        question: "Q40. Encryption is used for:",
        options: [
            "A) Speed",
            "B) Security",
            "C) Routing",
            "D) Compression"
        ],
        answer: 1,
        explanation: "Encryption protects data."
    },
    {
        topic: "Network Security",
        question: "Q41. Firewall is used to:",
        options: [
            "A) Increase speed",
            "B) Block unauthorized access",
            "C) Store data",
            "D) Compress files"
        ],
        answer: 1,
        explanation: "Firewall filters traffic."
    },
    {
        topic: "Network Security",
        question: "Q42. HTTPS provides:",
        options: [
            "A) Speed",
            "B) Security",
            "C) Routing",
            "D) Storage"
        ],
        answer: 1,
        explanation: "HTTPS uses encryption (SSL/TLS)."
    },
    {
        topic: "Network Security",
        question: "Q43. Which attack involves fake emails to steal data?",
        options: [
            "A) DoS",
            "B) Phishing",
            "C) Spoofing",
            "D) Sniffing"
        ],
        answer: 1,
        explanation: "Phishing tricks users into giving info."
    },
    {
        topic: "Network Security",
        question: "Q44. SSL/TLS is used for:",
        options: [
            "A) Routing",
            "B) Encryption",
            "C) Addressing",
            "D) Switching"
        ],
        answer: 1,
        explanation: "SSL/TLS secures communication."
    },
    {
        topic: "Next Generation Networks",
        question: "Q46. 5G provides:",
        options: [
            "A) Low speed",
            "B) High latency",
            "C) High speed & low latency",
            "D) No connectivity"
        ],
        answer: 2,
        explanation: "5G is fast with low delay."
    },
    {
        topic: "Next Generation Networks",
        question: "Q47. IoT stands for:",
        options: [
            "A) Internet of Technology",
            "B) Internet of Things",
            "C) Input of Things",
            "D) Integration of Technology"
        ],
        answer: 1,
        explanation: "IoT connects smart devices."
    },
    {
        topic: "Next Generation Networks",
        question: "Q48. SDN stands for:",
        options: [
            "A) Software-Defined Network",
            "B) Secure Data Network",
            "C) System Data Network",
            "D) Smart Device Network"
        ],
        answer: 0,
        explanation: "SDN separates control from hardware."
    },
    {
        topic: "Next Generation Networks",
        question: "Q49. Which technology is key for IoT?",
        options: [
            "A) Circuit switching",
            "B) Packet switching",
            "C) Manual switching",
            "D) Analog signals"
        ],
        answer: 1,
        explanation: "IoT uses packet-based communication."
    },
    {
        topic: "Next Generation Networks",
        question: "Q50. Which feature is associated with 5G?",
        options: [
            "A) High latency",
            "B) Low speed",
            "C) Ultra-low latency",
            "D) No internet"
        ],
        answer: 2,
        explanation: "5G provides very low delay."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q1. What will be the output?\nint x = 5;\nprintf(\"%d\", x++ + ++x);",
        options: [
            "A) 11",
            "B) 12",
            "C) 13",
            "D) Undefined"
        ],
        answer: 3,
        explanation: "Modifying variable twice in one expression leads to undefined behavior in C++."
    }
    ,{
        topic: "Programming Fundamentals",
        question: "Q2. Which language is purely object-oriented?",
        options: [
            "A) C++",
            "B) Java",
            "C) Python",
            "D) C"
        ],
        answer: 1,
        explanation: "Java enforces OOP concepts strictly (everything inside class)."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q3. Which phase detects syntax errors?",
        options: [
            "A) Execution",
            "B) Compilation",
            "C) Linking",
            "D) Runtime"
        ],
        answer: 1,
        explanation: "Syntax errors are caught during compilation."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q4. What is the default value of an uninitialized local variable in C++?",
        options: [
            "A) 0",
            "B) NULL",
            "C) Garbage value",
            "D) Undefined behavior"
        ],
        answer: 2,
        explanation: "Local variables contain garbage values."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q5. In Java, which data type is NOT primitive?",
        options: [
            "A) int",
            "B) float",
            "C) String",
            "D) char"
        ],
        answer: 2,
        explanation: "String is an object, not a primitive."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q6. What is the size of double in most systems?",
        options: [
            "A) 2 bytes",
            "B) 4 bytes",
            "C) 8 bytes",
            "D) 16 bytes"
        ],
        answer: 2,
        explanation: "Double usually occupies 8 bytes."
    },
    {
        topic: "Programming Fundamentals",
        question: "Q7. In Python, type of True is:",
        options: [
            "A) int",
            "B) bool",
            "C) string",
            "D) float"
        ],
        answer: 1,
        explanation: "True is a boolean type."
    },
    {
        topic: "Operators & Expressions",
        question: "Q8. What is the output of print(2 ** 3 ** 2)?",
        options: [
            "A) 64",
            "B) 512",
            "C) 256",
            "D) Error"
        ],
        answer: 1,
        explanation: "Exponentiation is right-associative → 2^(3²) = 512."
    },
    {
        topic: "Operators & Expressions",
        question: "Q9. What is the output of: int a = 10; int b = a++ + ++a; System.out.println(b);",
        options: [
            "A) 20",
            "B) 21",
            "C) 22",
            "D) 23"
        ],
        answer: 2,
        explanation: "a++ (10) + ++a (12) = 22."
    },
    {
        topic: "Operators & Expressions",
        question: "Q10. Which operator has highest precedence?",
        options: [
            "A) +",
            "B) *",
            "C) ()",
            "D) ="
        ],
        answer: 2,
        explanation: "Parentheses have highest precedence."
    },
    {
        topic: "Operators & Expressions",
        question: "Q11. What is the result of 5 & 3?",
        options: [
            "A) 1",
            "B) 7",
            "C) 0",
            "D) 2"
        ],
        answer: 0,
        explanation: "Bitwise AND → (101 & 011 = 001)."
    },
    {
        topic: "Control Structures",
        question: "Q12. What is the output of: for i in range(3): print(i)?",
        options: [
            "A) 1 2 3",
            "B) 0 1 2",
            "C) 0 1 2 3",
            "D) Error"
        ],
        answer: 1,
        explanation: "range(3) generates 0 to 2."
    },
    {
        topic: "Control Structures",
        question: "Q13. What will be the output of: int i = 0; while(i < 3) { printf(\"%d\", i); i++; }?",
        options: [
            "A) 123",
            "B) 012",
            "C) 321",
            "D) Infinite loop"
        ],
        answer: 1,
        explanation: "Loop prints from 0 to 2."
    },
    {
        topic: "Control Structures",
        question: "Q14. Which loop executes at least once?",
        options: [
            "A) for",
            "B) while",
            "C) do-while",
            "D) None"
        ],
        answer: 2,
        explanation: "do-while executes before checking condition."
    },
    {
        topic: "Control Structures",
        question: "Q15. What is the output of: if(false) System.out.println(\"A\"); else System.out.println(\"B\");?",
        options: [
            "A) A",
            "B) B",
            "C) Error",
            "D) Nothing"
        ],
        answer: 1,
        explanation: "Else block executes."
    },
    {
        topic: "Functions / Methods",
        question: "Q16. What is function overloading?",
        options: [
            "A) Same function name with different parameters",
            "B) Same function name with same parameters",
            "C) Different names same work",
            "D) Recursion"
        ],
        answer: 0,
        explanation: "Overloading means same name, different signatures."
    },
    {
        topic: "Functions / Methods",
        question: "Q17. What is output? def func(a, b=2): return a + b; print(func(3))",
        options: [
            "A) 3",
            "B) 5",
            "C) Error",
            "D) 2"
        ],
        answer: 1,
        explanation: "Default parameter b=2 → 3+2=5."
    },
    {
        topic: "Functions / Methods",
        question: "Q18. What is recursion?",
        options: [
            "A) Looping",
            "B) Function calling itself",
            "C) Conditional execution",
            "D) Variable declaration"
        ],
        answer: 1,
        explanation: "Recursion is a self-calling function."
    },
    {
        topic: "Functions / Methods",
        question: "Q19. Which is a pass-by-value language?",
        options: [
            "A) Java",
            "B) Python",
            "C) C++",
            "D) All"
        ],
        answer: 3,
        explanation: "All use pass-by-value (Python uses object references)."
    },
    {
        topic: "Functions / Methods",
        question: "Q20. What is output? int func(int x) { return x * x; } int main() { printf(\"%d\", func(3)); }",
        options: [
            "A) 3",
            "B) 6",
            "C) 9",
            "D) Error"
        ],
        answer: 2,
        explanation: "Function returns the square of 3 (9)."
    },
    {
        topic: "High-Level Trick MCQs",
        question: "Q21. What is output? x = [1,2,3]; print(x * 2)",
        options: [
            "A) [1,2,3,1,2,3]",
            "B) [2,4,6]",
            "C) Error",
            "D) [1,1,2,2,3,3]"
        ],
        answer: 0,
        explanation: "List repeats itself."
    },
    {
        topic: "High-Level Trick MCQs",
        question: "Q22. What is output? int x = 5; System.out.println(x == 5 ? \"Yes\" : \"No\");",
        options: [
            "A) Yes",
            "B) No",
            "C) Error",
            "D) 5"
        ],
        answer: 0,
        explanation: "Ternary operator returns \"Yes\"."
    },
    {
        topic: "High-Level Trick MCQs",
        question: "Q23. Which keyword stops a loop?",
        options: [
            "A) skip",
            "B) break",
            "C) stop",
            "D) exit"
        ],
        answer: 1,
        explanation: "break exits loop immediately."
    },
    {
        topic: "High-Level Trick MCQs",
        question: "Q24. What is output? int x = 1; if(x = 0) printf(\"Yes\"); else printf(\"No\");",
        options: [
            "A) Yes",
            "B) No",
            "C) Error",
            "D) Depends"
        ],
        answer: 1,
        explanation: "Assignment makes x=0 → false condition."
    },
    {
        topic: "Input / Output Handling",
        question: "Q25. In C++, which object is used for output?",
        options: [
            "A) cin",
            "B) cout",
            "C) printf",
            "D) scan"
        ],
        answer: 1,
        explanation: "cout is used for output in C++."
    },
    {
        topic: "Input / Output Handling",
        question: "Q26. Which function is used for formatted input in C?",
        options: [
            "A) printf()",
            "B) scanf()",
            "C) cin",
            "D) input()"
        ],
        answer: 1,
        explanation: "scanf() reads formatted input."
    },
    {
        topic: "Input / Output Handling",
        question: "Q27. What is output? print(\"Hello\", \"World\", sep=\"-\")",
        options: [
            "A) Hello World",
            "B) Hello-World",
            "C) HelloWorld",
            "D) Error"
        ],
        answer: 1,
        explanation: "sep defines separator between values."
    },
    {
        topic: "Input / Output Handling",
        question: "Q28. In Java, which class is used for input?",
        options: [
            "A) System",
            "B) Scanner",
            "C) InputReader",
            "D) ConsoleReader"
        ],
        answer: 1,
        explanation: "Scanner reads user input."
    },
    {
        topic: "Strings & Text Processing",
        question: "Q29. What is output? print(\"abc\".upper())",
        options: [
            "A) abc",
            "B) ABC",
            "C) Abc",
            "D) Error"
        ],
        answer: 1,
        explanation: "upper() converts to uppercase."
    },
    {
        topic: "Strings & Text Processing",
        question: "Q30. Strings in Java are:",
        options: [
            "A) Mutable",
            "B) Immutable",
            "C) Both",
            "D) None"
        ],
        answer: 1,
        explanation: "Java strings cannot be changed after creation."
    },
    {
        topic: "Strings & Text Processing",
        question: "Q31. What is output? string s = \"hello\"; cout << s[1];",
        options: [
            "A) h",
            "B) e",
            "C) l",
            "D) o"
        ],
        answer: 1,
        explanation: "Indexing starts from 0."
    },
    {
        topic: "Strings & Text Processing",
        question: "Q32. Which function finds length of string in Python?",
        options: [
            "A) length()",
            "B) size()",
            "C) len()",
            "D) count()"
        ],
        answer: 2,
        explanation: "len() returns string length."
    },
    {
        topic: "Arrays & Collections",
        question: "Q33. What is output? arr = [1,2,3]; print(arr[-1])",
        options: [
            "A) 1",
            "B) 2",
            "C) 3",
            "D) Error"
        ],
        answer: 2,
        explanation: "Negative index accesses from end."
    },
    {
        topic: "Arrays & Collections",
        question: "Q34. Array index starts from:",
        options: [
            "A) 1",
            "B) 0",
            "C) -1",
            "D) Depends"
        ],
        answer: 1,
        explanation: "Indexing starts from 0 in most languages."
    },
    {
        topic: "Arrays & Collections",
        question: "Q35. Which data structure follows FIFO?",
        options: [
            "A) Stack",
            "B) Queue",
            "C) Array",
            "D) Tree"
        ],
        answer: 1,
        explanation: "Queue follows First In First Out."
    },
    {
        topic: "Arrays & Collections",
        question: "Q36. What is output? int[] arr = {1,2,3}; System.out.println(arr.length);",
        options: [
            "A) 2",
            "B) 3",
            "C) 4",
            "D) Error"
        ],
        answer: 1,
        explanation: "length gives size of array."
    },
    {
        topic: "Object-Oriented Programming",
        question: "Q37. Which concept binds data and methods together?",
        options: [
            "A) Inheritance",
            "B) Encapsulation",
            "C) Polymorphism",
            "D) Abstraction"
        ],
        answer: 1,
        explanation: "Encapsulation combines data + functions."
    },
    {
        topic: "Object-Oriented Programming",
        question: "Q38. What is output of runtime polymorphism with parent A and child B (where A obj = new B())?",
        options: [
            "A) A",
            "B) B",
            "C) Error",
            "D) None"
        ],
        answer: 1,
        explanation: "Runtime polymorphism → child method executes."
    },
    {
        topic: "Object-Oriented Programming",
        question: "Q39. Which supports multiple inheritance?",
        options: [
            "A) Java (class)",
            "B) C++",
            "C) Python",
            "D) Both B & C"
        ],
        answer: 3,
        explanation: "C++ & Python support multiple inheritance."
    },
    {
        topic: "Object-Oriented Programming",
        question: "Q40. What is abstraction?",
        options: [
            "A) Hiding data",
            "B) Showing only essential features",
            "C) Copying objects",
            "D) Inheriting class"
        ],
        answer: 1,
        explanation: "Abstraction hides complexity, shows essentials."
    },
    {
        topic: "Memory Management",
        question: "Q41. Which memory is managed automatically in Java?",
        options: [
            "A) Stack",
            "B) Heap",
            "C) Register",
            "D) Cache"
        ],
        answer: 1,
        explanation: "Java uses garbage collection for heap."
    },
    {
        topic: "Memory Management",
        question: "Q42. What is a memory leak?",
        options: [
            "A) Extra memory",
            "B) Unused memory not released",
            "C) Fast memory",
            "D) Cache memory"
        ],
        answer: 1,
        explanation: "Memory not freed causes leak."
    },
    {
        topic: "Memory Management",
        question: "Q43. Which keyword is used to allocate memory in C++?",
        options: [
            "A) malloc",
            "B) alloc",
            "C) new",
            "D) create"
        ],
        answer: 2,
        explanation: "new allocates memory dynamically."
    },
    {
        topic: "Memory Management",
        question: "Q44. What is output? int *p = new int(5); cout << *p;",
        options: [
            "A) Address",
            "B) 5",
            "C) Error",
            "D) Garbage"
        ],
        answer: 1,
        explanation: "Pointer stores value 5."
    },
    {
        topic: "Memory Management",
        question: "Q45. Which language uses garbage collection?",
        options: [
            "A) C++",
            "B) Java",
            "C) C",
            "D) Assembly"
        ],
        answer: 1,
        explanation: "Java automatically frees memory."
    },
    {
        topic: "Memory Management",
        question: "Q46. What is output? a = \"hello\"; print(a[::-1])",
        options: [
            "A) hello",
            "B) olleh",
            "C) error",
            "D) hlole"
        ],
        answer: 1,
        explanation: "Slicing reverses string."
    },
    {
        topic: "Memory Management",
        question: "Q47. What happens if array index exceeds size?",
        options: [
            "A) Compile error",
            "B) Runtime error",
            "C) No effect",
            "D) Loop stops"
        ],
        answer: 1,
        explanation: "Causes runtime error (exception)."
    },
    {
        topic: "Memory Management",
        question: "Q48. Which concept allows same function name with different behavior?",
        options: [
            "A) Encapsulation",
            "B) Inheritance",
            "C) Polymorphism",
            "D) Abstraction"
        ],
        answer: 2,
        explanation: "Polymorphism enables multiple behaviors."
    },
    {
        topic: "Exception & Error Handling",
        question: "Q49. What is output? try: print(10/0) except ZeroDivisionError: print(\"Error\")",
        options: [
            "A) 0",
            "B) Error",
            "C) Exception",
            "D) Crash"
        ],
        answer: 1,
        explanation: "Exception is caught, so \"Error\" is printed."
    },
    {
        topic: "Exception & Error Handling",
        question: "Q50. Which block always executes?",
        options: [
            "A) try",
            "B) catch",
            "C) finally",
            "D) throw"
        ],
        answer: 2,
        explanation: "finally runs regardless of exception."
    },
    {
        topic: "Exception & Error Handling",
        question: "Q51. In Java, which keyword is used to throw exception?",
        options: [
            "A) throws",
            "B) throw",
            "C) catch",
            "D) final"
        ],
        answer: 1,
        explanation: "throw explicitly throws exception."
    },
    {
        topic: "Exception & Error Handling",
        question: "Q52. What is output? try { int x = 5/0; } catch(Exception e) { System.out.println(\"Handled\"); }",
        options: [
            "A) Error",
            "B) Handled",
            "C) Crash",
            "D) Nothing"
        ],
        answer: 1,
        explanation: "Exception is caught by catch block."
    },
    {
        topic: "Modules, Packages & Libraries",
        question: "Q53. In Python, which keyword imports module?",
        options: [
            "A) include",
            "B) import",
            "C) using",
            "D) require"
        ],
        answer: 1,
        explanation: "import is used to include modules."
    },
    {
        topic: "Modules, Packages & Libraries",
        question: "Q54. What is output? import math; print(math.sqrt(16))",
        options: [
            "A) 4",
            "B) 8",
            "C) 16",
            "D) Error"
        ],
        answer: 0,
        explanation: "sqrt(16) = 4."
    },
    {
        topic: "Modules, Packages & Libraries",
        question: "Q55. In Java, packages are used for:",
        options: [
            "A) Input",
            "B) Grouping classes",
            "C) Output",
            "D) Execution"
        ],
        answer: 1,
        explanation: "Packages organize related classes."
    },
    {
        topic: "Modules, Packages & Libraries",
        question: "Q56. Which is a standard library in C++?",
        options: [
            "A) iostream",
            "B) stdio",
            "C) math.h",
            "D) All"
        ],
        answer: 3,
        explanation: "All are standard libraries."
    },
    {
        topic: "Advanced Programming Concepts",
        question: "Q57. What is a lambda function?",
        options: [
            "A) Named function",
            "B) Anonymous function",
            "C) Recursive function",
            "D) Loop"
        ],
        answer: 1,
        explanation: "Lambda is anonymous (no name)."
    },
    {
        topic: "Advanced Programming Concepts",
        question: "Q58. What is output? f = lambda x: x * 2; print(f(3))",
        options: [
            "A) 3",
            "B) 6",
            "C) 9",
            "D) Error"
        ],
        answer: 1,
        explanation: "Lambda doubles the value."
    },
    {
        topic: "Advanced Programming Concepts",
        question: "Q59. What is a closure?",
        options: [
            "A) Loop",
            "B) Function with preserved variables",
            "C) Class",
            "D) Object"
        ],
        answer: 1,
        explanation: "Closure remembers outer scope variables."
    },
    {
        topic: "Advanced Programming Concepts",
        question: "Q60. Which concept delays execution until needed?",
        options: [
            "A) Recursion",
            "B) Lazy evaluation",
            "C) Inheritance",
            "D) Loop"
        ],
        answer: 1,
        explanation: "Lazy evaluation executes when required."
    },
    {
        topic: "Concurrency & Parallelism",
        question: "Q61. Which is used for multitasking?",
        options: [
            "A) Thread",
            "B) Variable",
            "C) Loop",
            "D) Function"
        ],
        answer: 0,
        explanation: "Threads enable concurrent execution."
    },
    {
        topic: "Concurrency & Parallelism",
        question: "Q62. What is a race condition?",
        options: [
            "A) Fast execution",
            "B) Conflict between threads",
            "C) Loop error",
            "D) Compilation error"
        ],
        answer: 1,
        explanation: "Multiple threads accessing shared data."
    },
    {
        topic: "Concurrency & Parallelism",
        question: "Q63. Which mechanism prevents a race condition?",
        options: [
            "A) Loop",
            "B) Lock/Mutex",
            "C) Function",
            "D) Array"
        ],
        answer: 1,
        explanation: "Locks ensure safe access."
    },
    {
        topic: "Concurrency & Parallelism",
        question: "Q64. Parallelism means:",
        options: [
            "A) Sequential execution",
            "B) Simultaneous execution",
            "C) Delayed execution",
            "D) Infinite loop"
        ],
        answer: 1,
        explanation: "Tasks run at same time."
    },
    {
        topic: "Debugging, Testing & Optimization",
        question: "Q65. Debugging means:",
        options: [
            "A) Writing code",
            "B) Finding errors",
            "C) Compiling",
            "D) Running"
        ],
        answer: 1,
        explanation: "Debugging fixes errors."
    },
    {
        topic: "Debugging, Testing & Optimization",
        question: "Q66. Which testing checks individual units?",
        options: [
            "A) System testing",
            "B) Integration testing",
            "C) Unit testing",
            "D) Acceptance testing"
        ],
        answer: 2,
        explanation: "Unit testing tests small parts."
    },
    {
        topic: "Debugging, Testing & Optimization",
        question: "Q67. What is output? assert 2 + 2 == 4; print(\"OK\")",
        options: [
            "A) Error",
            "B) OK",
            "C) Nothing",
            "D) Crash"
        ],
        answer: 1,
        explanation: "Assertion is true, so continues."
    },
    {
        topic: "Debugging, Testing & Optimization",
        question: "Q68. Optimization improves:",
        options: [
            "A) Code length",
            "B) Performance",
            "C) Errors",
            "D) Variables"
        ],
        answer: 1,
        explanation: "Optimization increases efficiency."
    },
    {
        topic: "Software Development Practices",
        question: "Q69. What is version control?",
        options: [
            "A) Debugging",
            "B) Managing code changes",
            "C) Compiling",
            "D) Running code"
        ],
        answer: 1,
        explanation: "Tracks changes in code."
    },
    {
        topic: "Software Development Practices",
        question: "Q70. Which tool is used for version control?",
        options: [
            "A) Git",
            "B) Java",
            "C) Python",
            "D) HTML"
        ],
        answer: 0,
        explanation: "Git manages source code versions."
    },
    {
        topic: "Software Development Practices",
        question: "Q71. Agile methodology focuses on:",
        options: [
            "A) Documentation only",
            "B) Flexibility & iteration",
            "C) Testing only",
            "D) Coding only"
        ],
        answer: 1,
        explanation: "Agile supports iterative development."
    },
    {
        topic: "Software Development Practices",
        question: "Q72. What is code review?",
        options: [
            "A) Writing code",
            "B) Checking code by others",
            "C) Compiling",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Improves quality by peer review."
    },
    {
        topic: "Tricky Programming MCQs",
        question: "Q73. What is output? try: print(\"A\") finally: print(\"B\")",
        options: [
            "A) A",
            "B) B",
            "C) A B",
            "D) Error"
        ],
        answer: 2,
        explanation: "finally always executes."
    },
    {
        topic: "Tricky Programming MCQs",
        question: "Q74. Deadlock occurs when:",
        options: [
            "A) One thread runs",
            "B) Threads wait forever",
            "C) Program ends",
            "D) Error occurs"
        ],
        answer: 1,
        explanation: "Deadlock = infinite waiting."
    },
    {
        topic: "Data Structures & Algorithms",
        question: "Q1. What is the time complexity of accessing an element in an array?",
        options: [
            "A) O(n)",
            "B) O(log n)",
            "C) O(1)",
            "D) O(n log n)"
        ],
        answer: 2,
        explanation: "Arrays allow direct indexing → constant time."
    },
    {
        topic: "Data Structures & Algorithms",
        question: "Q2. Which case defines worst-case complexity?",
        options: [
            "A) Best input",
            "B) Average input",
            "C) Maximum time taken",
            "D) Minimum time taken"
        ],
        answer: 2,
        explanation: "Worst case = maximum execution time."
    },
    {
        topic: "Data Structures & Algorithms",
        question: "Q3. Which notation represents upper bound?",
        options: [
            "A) Ω (Omega)",
            "B) Θ (Theta)",
            "C) O (Big-O)",
            "D) α"
        ],
        answer: 2,
        explanation: "Big-O gives upper bound of complexity."
    },
    {
        topic: "HTML Fundamentals",
        question: "Q4. Which HTML tag defines the largest heading?",
        options: [
            "A) <head>",
            "B) <h1>",
            "C) <h6>",
            "D) <title>"
        ],
        answer: 1,
        explanation: "<h1> defines largest heading."
    },
    {
        topic: "HTML Fundamentals",
        question: "Q8. What is output? <p>Hello</p>",
        options: [
            "A) Error",
            "B) Hello",
            "C) <Hello>",
            "D) Blank"
        ],
        answer: 1,
        explanation: "Paragraph tag displays text."
    },
    {
        topic: "CSS Fundamentals",
        question: "Q9. CSS is used for:",
        options: [
            "A) Structure",
            "B) Styling",
            "C) Logic",
            "D) Database"
        ],
        answer: 1,
        explanation: "CSS controls design/layout."
    },
    {
        topic: "CSS Fundamentals",
        question: "Q10. Which property changes text color?",
        options: [
            "A) background",
            "B) font",
            "C) color",
            "D) text-style"
        ],
        answer: 2,
        explanation: "color sets text color."
    },
    {
        topic: "CSS Fundamentals",
        question: "Q11. What is output? p { color: red; }",
        options: [
            "A) Text hidden",
            "B) Text red",
            "C) Error",
            "D) Text blue"
        ],
        answer: 1,
        explanation: "Applies red color to paragraph."
    },
    {
        topic: "Advanced CSS & Responsive Design",
        question: "Q12. Flexbox is used for:",
        options: [
            "A) Database",
            "B) Layout design",
            "C) Backend",
            "D) Security"
        ],
        answer: 1,
        explanation: "Flexbox helps in responsive layout."
    },
    {
        topic: "Advanced CSS & Responsive Design",
        question: "Q13. Which unit is responsive?",
        options: [
            "A) px",
            "B) em",
            "C) pt",
            "D) cm"
        ],
        answer: 1,
        explanation: "em adjusts based on parent size."
    },
    {
        topic: "Advanced CSS & Responsive Design",
        question: "Q14. Media queries are used for:",
        options: [
            "A) Animation",
            "B) Responsive design",
            "C) Database",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Adjust layout for different screens."
    },
    {
        topic: "JavaScript Fundamentals",
        question: "Q15. JavaScript is:",
        options: [
            "A) Markup language",
            "B) Programming language",
            "C) Styling language",
            "D) Database"
        ],
        answer: 1,
        explanation: "JS adds logic to web pages."
    },
    {
        topic: "JavaScript Fundamentals",
        question: "Q16. What is output? console.log(2 + \"2\");",
        options: [
            "A) 4",
            "B) 22",
            "C) Error",
            "D) NaN"
        ],
        answer: 1,
        explanation: "String concatenation occurs."
    },
    {
        topic: "JavaScript Fundamentals",
        question: "Q17. Which keyword declares a variable?",
        options: [
            "A) var",
            "B) let",
            "C) const",
            "D) All"
        ],
        answer: 3,
        explanation: "All are used for variable declaration."
    },
    {
        topic: "Advanced JavaScript",
        question: "Q18. What is a closure?",
        options: [
            "A) Loop",
            "B) Function with preserved scope",
            "C) Object",
            "D) Array"
        ],
        answer: 1,
        explanation: "Closure remembers outer variables."
    },
    {
        topic: "Advanced JavaScript",
        question: "Q19. What is output? let x = 5; setTimeout(() => console.log(x), 0); x = 10;",
        options: [
            "A) 5",
            "B) 10",
            "C) Error",
            "D) Undefined"
        ],
        answer: 1,
        explanation: "Executes after stack → updated value printed."
    },
    {
        topic: "Advanced JavaScript",
        question: "Q20. Promise is used for:",
        options: [
            "A) Styling",
            "B) Asynchronous operations",
            "C) Database",
            "D) HTML"
        ],
        answer: 1,
        explanation: "Handles async tasks."
    },
    {
        topic: "Frontend Frameworks & Libraries",
        question: "Q21. Which is a frontend framework?",
        options: [
            "A) Django",
            "B) React",
            "C) MySQL",
            "D) Node.js"
        ],
        answer: 1,
        explanation: "React is used for UI development."
    },
    {
        topic: "Frontend Frameworks & Libraries",
        question: "Q22. Which is a JavaScript library?",
        options: [
            "A) Angular",
            "B) React",
            "C) Vue",
            "D) All"
        ],
        answer: 3,
        explanation: "All are JS frameworks/libraries."
    },
    {
        topic: "Frontend Frameworks & Libraries",
        question: "Q23. Virtual DOM is used in:",
        options: [
            "A) HTML",
            "B) CSS",
            "C) React",
            "D) PHP"
        ],
        answer: 2,
        explanation: "React uses virtual DOM for efficiency."
    },
    {
        topic: "Backend Development Fundamentals",
        question: "Q24. Backend handles:",
        options: [
            "A) UI",
            "B) Server logic",
            "C) Styling",
            "D) Animation"
        ],
        answer: 1,
        explanation: "Backend processes data and logic."
    },
    {
        topic: "Backend Development Fundamentals",
        question: "Q25. Which is a backend language?",
        options: [
            "A) HTML",
            "B) CSS",
            "C) Python",
            "D) Bootstrap"
        ],
        answer: 2,
        explanation: "Python is used in backend."
    },
    {
        topic: "Backend Development Fundamentals",
        question: "Q26. Database stores:",
        options: [
            "A) UI",
            "B) Data",
            "C) Styles",
            "D) Code"
        ],
        answer: 1,
        explanation: "Database manages data."
    },
    {
        topic: "Web Dev Tricky & Important MCQs",
        question: "Q27. Which is NOT JavaScript data type?",
        options: [
            "A) Number",
            "B) String",
            "C) Boolean",
            "D) Float"
        ],
        answer: 3,
        explanation: "JS uses Number, not separate float type."
    },
    {
        topic: "Web Dev Tricky & Important MCQs",
        question: "Q28. Which CSS has highest priority?",
        options: [
            "A) External",
            "B) Internal",
            "C) Inline",
            "D) None"
        ],
        answer: 2,
        explanation: "Inline CSS overrides others."
    },
    {
        topic: "Web Dev Tricky & Important MCQs",
        question: "Q29. Which method adds an element at the end of an array (JS)?",
        options: [
            "A) push()",
            "B) pop()",
            "C) shift()",
            "D) unshift()"
        ],
        answer: 0,
        explanation: "push() adds element at end."
    },
    {
        topic: "Server-Side Programming",
        question: "Q30. Server-side programming is executed on:",
        options: [
            "A) Client browser",
            "B) Server",
            "C) Database",
            "D) Network"
        ],
        answer: 1,
        explanation: "Server processes logic before sending response."
    },
    {
        topic: "Server-Side Programming",
        question: "Q31. Which is a server-side language?",
        options: [
            "A) HTML",
            "B) CSS",
            "C) JavaScript (Node.js)",
            "D) Bootstrap"
        ],
        answer: 2,
        explanation: "Node.js allows JavaScript on server."
    },
    {
        topic: "Server-Side Programming",
        question: "Q32. What does server return to client?",
        options: [
            "A) Code only",
            "B) Response (HTML/JSON)",
            "C) Database",
            "D) CSS only"
        ],
        answer: 1,
        explanation: "Server sends processed response."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q33. Which database is relational?",
        options: [
            "A) MongoDB",
            "B) MySQL",
            "C) Firebase",
            "D) Redis"
        ],
        answer: 1,
        explanation: "MySQL uses tables (RDBMS)."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q34. SQL is used for:",
        options: [
            "A) Styling",
            "B) Querying database",
            "C) Programming",
            "D) Hosting"
        ],
        answer: 1,
        explanation: "SQL manipulates database data."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q35. Primary key is:",
        options: [
            "A) Duplicate value",
            "B) Unique identifier",
            "C) Foreign key",
            "D) Index"
        ],
        answer: 1,
        explanation: "Identifies each record uniquely."
    },
    {
        topic: "Web Security",
        question: "Q36. Which attack injects malicious scripts?",
        options: [
            "A) SQL Injection",
            "B) XSS",
            "C) CSRF",
            "D) Phishing"
        ],
        answer: 1,
        explanation: "XSS injects scripts into web pages."
    },
    {
        topic: "Web Security",
        question: "Q37. HTTPS ensures:",
        options: [
            "A) Speed",
            "B) Security",
            "C) Styling",
            "D) Storage"
        ],
        answer: 1,
        explanation: "Uses encryption for secure communication."
    },
    {
        topic: "Web Security",
        question: "Q38. SQL Injection targets:",
        options: [
            "A) UI",
            "B) Database",
            "C) CSS",
            "D) Browser"
        ],
        answer: 1,
        explanation: "Exploits database queries."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q39. Which improves performance?",
        options: [
            "A) Large images",
            "B) Minification",
            "C) Extra scripts",
            "D) Slow server"
        ],
        answer: 1,
        explanation: "Minification reduces file size."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q40. Caching is used to:",
        options: [
            "A) Increase load time",
            "B) Reduce load time",
            "C) Delete data",
            "D) Encrypt data"
        ],
        answer: 1,
        explanation: "Stores data for faster access."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q41. CDN stands for:",
        options: [
            "A) Central Data Network",
            "B) Content Delivery Network",
            "C) Code Delivery Network",
            "D) Control Data Network"
        ],
        answer: 1,
        explanation: "CDN delivers content faster globally."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q42. Debugging means:",
        options: [
            "A) Writing code",
            "B) Fixing errors",
            "C) Deploying",
            "D) Designing"
        ],
        answer: 1,
        explanation: "Debugging removes bugs."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q43. Which tool is used for browser debugging?",
        options: [
            "A) Git",
            "B) Chrome DevTools",
            "C) MySQL",
            "D) Node"
        ],
        answer: 1,
        explanation: "DevTools helps inspect and debug."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q44. Unit testing checks:",
        options: [
            "A) Whole system",
            "B) Individual components",
            "C) UI",
            "D) Database"
        ],
        answer: 1,
        explanation: "Tests small units of code."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q45. Deployment means:",
        options: [
            "A) Coding",
            "B) Making app live",
            "C) Testing",
            "D) Designing"
        ],
        answer: 1,
        explanation: "Deploying = publishing application."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q46. Which is hosting platform?",
        options: [
            "A) GitHub",
            "B) Vercel",
            "C) Python",
            "D) CSS"
        ],
        answer: 1,
        explanation: "Vercel hosts web apps."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q47. Domain name is:",
        options: [
            "A) IP address",
            "B) Website address",
            "C) Database",
            "D) Server"
        ],
        answer: 1,
        explanation: "Human-readable website address."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q48. API stands for:",
        options: [
            "A) Application Programming Interface",
            "B) Advanced Program Integration",
            "C) Application Process Interface",
            "D) None"
        ],
        answer: 0,
        explanation: "API connects different systems."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q49. Which method retrieves data?",
        options: [
            "A) POST",
            "B) GET",
            "C) PUT",
            "D) DELETE"
        ],
        answer: 1,
        explanation: "GET fetches data from server."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q50. JSON is used for:",
        options: [
            "A) Styling",
            "B) Data exchange",
            "C) Coding",
            "D) Hosting"
        ],
        answer: 1,
        explanation: "JSON transfers data between client/server."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q51. MVC stands for:",
        options: [
            "A) Model View Controller",
            "B) Main View Control",
            "C) Model Version Control",
            "D) None"
        ],
        answer: 0,
        explanation: "MVC separates logic, UI, and data."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q52. Git is used for:",
        options: [
            "A) Testing",
            "B) Version control",
            "C) Hosting",
            "D) Debugging"
        ],
        answer: 1,
        explanation: "Tracks code changes."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q53. CI/CD means:",
        options: [
            "A) Code Integration / Code Deployment",
            "B) Continuous Integration / Continuous Deployment",
            "C) Control Integration / Code Development",
            "D) None"
        ],
        answer: 1,
        explanation: "Automates build and deployment."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q54. Which HTTP method updates data?",
        options: [
            "A) GET",
            "B) POST",
            "C) PUT",
            "D) DELETE"
        ],
        answer: 2,
        explanation: "PUT updates existing resource."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q55. Which is stateless protocol?",
        options: [
            "A) FTP",
            "B) HTTP",
            "C) SMTP",
            "D) TCP"
        ],
        answer: 1,
        explanation: "HTTP does not store session state."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q1. Artificial Intelligence refers to:",
        options: [
            "A) Human intelligence",
            "B) Machine intelligence",
            "C) Hardware design",
            "D) Networking"
        ],
        answer: 1,
        explanation: "AI enables machines to mimic human intelligence."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q2. Machine Learning is a subset of:",
        options: [
            "A) Data Science",
            "B) AI",
            "C) Programming",
            "D) Networking"
        ],
        answer: 1,
        explanation: "ML is a branch of AI."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q3. Data Analytics is used for:",
        options: [
            "A) Coding",
            "B) Extracting insights from data",
            "C) Designing UI",
            "D) Networking"
        ],
        answer: 1,
        explanation: "It analyzes data for decision-making."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q4. Which field is essential for ML?",
        options: [
            "A) Algebra",
            "B) Calculus",
            "C) Statistics",
            "D) All"
        ],
        answer: 3,
        explanation: "ML depends on all these math fields."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q5. Mean is:",
        options: [
            "A) Middle value",
            "B) Average value",
            "C) Highest value",
            "D) Lowest value"
        ],
        answer: 1,
        explanation: "Mean = sum of values / total values."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q6. Standard deviation measures:",
        options: [
            "A) Mean",
            "B) Spread of data",
            "C) Maximum value",
            "D) Minimum value"
        ],
        answer: 1,
        explanation: "Shows variability in data."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q7. Which library is used for numerical computing?",
        options: [
            "A) Pandas",
            "B) NumPy",
            "C) Matplotlib",
            "D) TensorFlow"
        ],
        answer: 1,
        explanation: "NumPy handles arrays and math operations."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q8. Pandas is used for:",
        options: [
            "A) Graphics",
            "B) Data manipulation",
            "C) Machine learning",
            "D) Networking"
        ],
        answer: 1,
        explanation: "Pandas works with dataframes."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q9. What is output? import numpy as np; print(np.array([1,2,3]) * 2)",
        options: [
            "A) [1,2,3,1,2,3]",
            "B) [2,4,6]",
            "C) Error",
            "D) [1,4,9]"
        ],
        answer: 1,
        explanation: "NumPy multiplies element-wise."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q10. Data cleaning involves:",
        options: [
            "A) Adding errors",
            "B) Removing noise",
            "C) Coding",
            "D) Visualization"
        ],
        answer: 1,
        explanation: "Cleaning improves data quality."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q11. Missing data is handled by:",
        options: [
            "A) Ignoring",
            "B) Imputation",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Imputation fills missing values."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q12. Normalization is used to:",
        options: [
            "A) Increase values",
            "B) Scale data",
            "C) Delete data",
            "D) Sort data"
        ],
        answer: 1,
        explanation: "Brings data to same scale."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q13. EDA is used for:",
        options: [
            "A) Modeling",
            "B) Understanding data",
            "C) Coding",
            "D) Deployment"
        ],
        answer: 1,
        explanation: "EDA explores patterns and trends."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q14. Which is used for visualization?",
        options: [
            "A) NumPy",
            "B) Pandas",
            "C) Matplotlib",
            "D) SQL"
        ],
        answer: 2,
        explanation: "Matplotlib creates graphs."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q15. Histogram shows:",
        options: [
            "A) Relationship",
            "B) Frequency distribution",
            "C) Correlation",
            "D) Error"
        ],
        answer: 1,
        explanation: "Displays distribution of data."
    },
    {
        topic: "Supervised Learning",
        question: "Q16. Supervised learning uses:",
        options: [
            "A) Unlabeled data",
            "B) Labeled data",
            "C) Random data",
            "D) No data"
        ],
        answer: 1,
        explanation: "Input-output pairs are known."
    },
    {
        topic: "Supervised Learning",
        question: "Q17. Example of supervised learning:",
        options: [
            "A) Clustering",
            "B) Classification",
            "C) Dimensionality reduction",
            "D) Association"
        ],
        answer: 1,
        explanation: "Classification predicts labels."
    },
    {
        topic: "Supervised Learning",
        question: "Q18. Regression is used for:",
        options: [
            "A) Classification",
            "B) Continuous output",
            "C) Clustering",
            "D) Sorting"
        ],
        answer: 1,
        explanation: "Predicts numeric values."
    },
    {
        topic: "Ensemble Learning",
        question: "Q19. Ensemble learning combines:",
        options: [
            "A) Data",
            "B) Multiple models",
            "C) Algorithms",
            "D) Variables"
        ],
        answer: 1,
        explanation: "Improves performance by combining models."
    },
    {
        topic: "Ensemble Learning",
        question: "Q20. Random Forest is:",
        options: [
            "A) Single tree",
            "B) Multiple decision trees",
            "C) Neural network",
            "D) Clustering"
        ],
        answer: 1,
        explanation: "Uses many trees for prediction."
    },
    {
        topic: "Ensemble Learning",
        question: "Q21. Boosting improves:",
        options: [
            "A) Speed",
            "B) Accuracy",
            "C) Memory",
            "D) Code"
        ],
        answer: 1,
        explanation: "Boosting reduces errors."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q22. Unsupervised learning uses:",
        options: [
            "A) Labeled data",
            "B) Unlabeled data",
            "C) No data",
            "D) Sorted data"
        ],
        answer: 1,
        explanation: "Finds patterns without labels."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q23. Clustering groups:",
        options: [
            "A) Similar data",
            "B) Random data",
            "C) Numbers",
            "D) Code"
        ],
        answer: 0,
        explanation: "Groups similar items."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q24. K-means is used for:",
        options: [
            "A) Classification",
            "B) Clustering",
            "C) Regression",
            "D) Sorting"
        ],
        answer: 1,
        explanation: "K-means forms clusters."
    },
    {
        topic: "Model Evaluation & Validation",
        question: "Q25. Accuracy measures:",
        options: [
            "A) Error",
            "B) Correct predictions",
            "C) Speed",
            "D) Data"
        ],
        answer: 1,
        explanation: "Accuracy = correct predictions / total."
    },
    {
        topic: "Server-Side Programming",
        question: "Q31. Which is a server-side language?",
        options: [
            "A) HTML",
            "B) CSS",
            "C) JavaScript (Node.js)",
            "D) Bootstrap"
        ],
        answer: 2,
        explanation: "Node.js allows JavaScript on server."
    },
    {
        topic: "Server-Side Programming",
        question: "Q32. What does server return to client?",
        options: [
            "A) Code only",
            "B) Response (HTML/JSON)",
            "C) Database",
            "D) CSS only"
        ],
        answer: 1,
        explanation: "Server sends processed response."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q33. Which database is relational?",
        options: [
            "A) MongoDB",
            "B) MySQL",
            "C) Firebase",
            "D) Redis"
        ],
        answer: 1,
        explanation: "MySQL uses tables (RDBMS)."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q34. SQL is used for:",
        options: [
            "A) Styling",
            "B) Querying database",
            "C) Programming",
            "D) Hosting"
        ],
        answer: 1,
        explanation: "SQL manipulates database data."
    },
    {
        topic: "Databases for Web Applications",
        question: "Q35. Primary key is:",
        options: [
            "A) Duplicate value",
            "B) Unique identifier",
            "C) Foreign key",
            "D) Index"
        ],
        answer: 1,
        explanation: "Identifies each record uniquely."
    },
    {
        topic: "Web Security",
        question: "Q36. Which attack injects malicious scripts?",
        options: [
            "A) SQL Injection",
            "B) XSS",
            "C) CSRF",
            "D) Phishing"
        ],
        answer: 1,
        explanation: "XSS injects scripts into web pages."
    },
    {
        topic: "Web Security",
        question: "Q37. HTTPS ensures:",
        options: [
            "A) Speed",
            "B) Security",
            "C) Styling",
            "D) Storage"
        ],
        answer: 1,
        explanation: "Uses encryption for secure communication."
    },
    {
        topic: "Web Security",
        question: "Q38. SQL Injection targets:",
        options: [
            "A) UI",
            "B) Database",
            "C) CSS",
            "D) Browser"
        ],
        answer: 1,
        explanation: "Exploits database queries."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q39. Which improves performance?",
        options: [
            "A) Large images",
            "B) Minification",
            "C) Extra scripts",
            "D) Slow server"
        ],
        answer: 1,
        explanation: "Minification reduces file size."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q40. Caching is used to:",
        options: [
            "A) Increase load time",
            "B) Reduce load time",
            "C) Delete data",
            "D) Encrypt data"
        ],
        answer: 1,
        explanation: "Stores data for faster access."
    },
    {
        topic: "Web Performance & Optimization",
        question: "Q41. CDN stands for:",
        options: [
            "A) Central Data Network",
            "B) Content Delivery Network",
            "C) Code Delivery Network",
            "D) Control Data Network"
        ],
        answer: 1,
        explanation: "CDN delivers content faster globally."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q42. Debugging means:",
        options: [
            "A) Writing code",
            "B) Fixing errors",
            "C) Deploying",
            "D) Designing"
        ],
        answer: 1,
        explanation: "Debugging removes bugs."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q43. Which tool is used for browser debugging?",
        options: [
            "A) Git",
            "B) Chrome DevTools",
            "C) MySQL",
            "D) Node"
        ],
        answer: 1,
        explanation: "DevTools helps inspect and debug."
    },
    {
        topic: "Web Testing & Debugging",
        question: "Q44. Unit testing checks:",
        options: [
            "A) Whole system",
            "B) Individual components",
            "C) UI",
            "D) Database"
        ],
        answer: 1,
        explanation: "Tests small units of code."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q45. Deployment means:",
        options: [
            "A) Coding",
            "B) Making app live",
            "C) Testing",
            "D) Designing"
        ],
        answer: 1,
        explanation: "Deploying = publishing application."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q46. Which is hosting platform?",
        options: [
            "A) GitHub",
            "B) Vercel",
            "C) Python",
            "D) CSS"
        ],
        answer: 1,
        explanation: "Vercel hosts web apps."
    },
    {
        topic: "Deployment & Hosting",
        question: "Q47. Domain name is:",
        options: [
            "A) IP address",
            "B) Website address",
            "C) Database",
            "D) Server"
        ],
        answer: 1,
        explanation: "Human-readable website address."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q48. API stands for:",
        options: [
            "A) Application Programming Interface",
            "B) Advanced Program Integration",
            "C) Application Process Interface",
            "D) None"
        ],
        answer: 0,
        explanation: "API connects different systems."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q49. Which method retrieves data?",
        options: [
            "A) POST",
            "B) GET",
            "C) PUT",
            "D) DELETE"
        ],
        answer: 1,
        explanation: "GET fetches data from server."
    },
    {
        topic: "Web APIs & Integration",
        question: "Q50. JSON is used for:",
        options: [
            "A) Styling",
            "B) Data exchange",
            "C) Coding",
            "D) Hosting"
        ],
        answer: 1,
        explanation: "JSON transfers data between client/server."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q51. MVC stands for:",
        options: [
            "A) Model View Controller",
            "B) Main View Control",
            "C) Model Version Control",
            "D) None"
        ],
        answer: 0,
        explanation: "MVC separates logic, UI, and data."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q52. Git is used for:",
        options: [
            "A) Testing",
            "B) Version control",
            "C) Hosting",
            "D) Debugging"
        ],
        answer: 1,
        explanation: "Tracks code changes."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q53. CI/CD means:",
        options: [
            "A) Code Integration / Code Deployment",
            "B) Continuous Integration / Continuous Deployment",
            "C) Control Integration / Code Development",
            "D) None"
        ],
        answer: 1,
        explanation: "Automates build and deployment."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q54. Which HTTP method updates data?",
        options: [
            "A) GET",
            "B) POST",
            "C) PUT",
            "D) DELETE"
        ],
        answer: 2,
        explanation: "PUT updates existing resource."
    },
    {
        topic: "Modern Web Development Practices",
        question: "Q55. Which is stateless protocol?",
        options: [
            "A) FTP",
            "B) HTTP",
            "C) SMTP",
            "D) TCP"
        ],
        answer: 1,
        explanation: "HTTP does not store session state."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q1. Artificial Intelligence refers to:",
        options: [
            "A) Human intelligence",
            "B) Machine intelligence",
            "C) Hardware design",
            "D) Networking"
        ],
        answer: 1,
        explanation: "AI enables machines to mimic human intelligence."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q2. Machine Learning is a subset of:",
        options: [
            "A) Data Science",
            "B) AI",
            "C) Programming",
            "D) Networking"
        ],
        answer: 1,
        explanation: "ML is a branch of AI."
    },
    {
        topic: "Introduction to AI, ML & Data Analytics",
        question: "Q3. Data Analytics is used for:",
        options: [
            "A) Coding",
            "B) Extracting insights from data",
            "C) Designing UI",
            "D) Networking"
        ],
        answer: 1,
        explanation: "It analyzes data for decision-making."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q4. Which field is essential for ML?",
        options: [
            "A) Algebra",
            "B) Calculus",
            "C) Statistics",
            "D) All"
        ],
        answer: 3,
        explanation: "ML depends on all these math fields."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q5. Mean is:",
        options: [
            "A) Middle value",
            "B) Average value",
            "C) Highest value",
            "D) Lowest value"
        ],
        answer: 1,
        explanation: "Mean = sum of values / total values."
    },
    {
        topic: "Mathematical Foundations (AI/ML)",
        question: "Q6. Standard deviation measures:",
        options: [
            "A) Mean",
            "B) Spread of data",
            "C) Maximum value",
            "D) Minimum value"
        ],
        answer: 1,
        explanation: "Shows variability in data."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q7. Which library is used for numerical computing?",
        options: [
            "A) Pandas",
            "B) NumPy",
            "C) Matplotlib",
            "D) TensorFlow"
        ],
        answer: 1,
        explanation: "NumPy handles arrays and math operations."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q8. Pandas is used for:",
        options: [
            "A) Graphics",
            "B) Data manipulation",
            "C) Machine learning",
            "D) Networking"
        ],
        answer: 1,
        explanation: "Pandas works with dataframes."
    },
    {
        topic: "Python for AI & Data Analytics",
        question: "Q9. What is output? import numpy as np; print(np.array([1,2,3]) * 2)",
        options: [
            "A) [1,2,3,1,2,3]",
            "B) [2,4,6]",
            "C) Error",
            "D) [1,4,9]"
        ],
        answer: 1,
        explanation: "NumPy multiplies element-wise."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q10. Data cleaning involves:",
        options: [
            "A) Adding errors",
            "B) Removing noise",
            "C) Coding",
            "D) Visualization"
        ],
        answer: 1,
        explanation: "Cleaning improves data quality."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q11. Missing data is handled by:",
        options: [
            "A) Ignoring",
            "B) Imputation",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Imputation fills missing values."
    },
    {
        topic: "Data Collection & Pre-processing",
        question: "Q12. Normalization is used to:",
        options: [
            "A) Increase values",
            "B) Scale data",
            "C) Delete data",
            "D) Sort data"
        ],
        answer: 1,
        explanation: "Brings data to same scale."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q13. EDA is used for:",
        options: [
            "A) Modeling",
            "B) Understanding data",
            "C) Coding",
            "D) Deployment"
        ],
        answer: 1,
        explanation: "EDA explores patterns and trends."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q14. Which is used for visualization?",
        options: [
            "A) NumPy",
            "B) Pandas",
            "C) Matplotlib",
            "D) SQL"
        ],
        answer: 2,
        explanation: "Matplotlib creates graphs."
    },
    {
        topic: "Exploratory Data Analysis (EDA)",
        question: "Q15. Histogram shows:",
        options: [
            "A) Relationship",
            "B) Frequency distribution",
            "C) Correlation",
            "D) Error"
        ],
        answer: 1,
        explanation: "Displays distribution of data."
    },
    {
        topic: "Supervised Learning",
        question: "Q16. Supervised learning uses:",
        options: [
            "A) Unlabeled data",
            "B) Labeled data",
            "C) Random data",
            "D) No data"
        ],
        answer: 1,
        explanation: "Input-output pairs are known."
    },
    {
        topic: "Supervised Learning",
        question: "Q17. Example of supervised learning:",
        options: [
            "A) Clustering",
            "B) Classification",
            "C) Dimensionality reduction",
            "D) Association"
        ],
        answer: 1,
        explanation: "Classification predicts labels."
    },
    {
        topic: "Supervised Learning",
        question: "Q18. Regression is used for:",
        options: [
            "A) Classification",
            "B) Continuous output",
            "C) Clustering",
            "D) Sorting"
        ],
        answer: 1,
        explanation: "Predicts numeric values."
    },
    {
        topic: "Ensemble Learning",
        question: "Q19. Ensemble learning combines:",
        options: [
            "A) Data",
            "B) Multiple models",
            "C) Algorithms",
            "D) Variables"
        ],
        answer: 1,
        explanation: "Improves performance by combining models."
    },
    {
        topic: "Ensemble Learning",
        question: "Q20. Random Forest is:",
        options: [
            "A) Single tree",
            "B) Multiple decision trees",
            "C) Neural network",
            "D) Clustering"
        ],
        answer: 1,
        explanation: "Uses many trees for prediction."
    },
    {
        topic: "Ensemble Learning",
        question: "Q21. Boosting improves:",
        options: [
            "A) Speed",
            "B) Accuracy",
            "C) Memory",
            "D) Code"
        ],
        answer: 1,
        explanation: "Boosting reduces errors."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q22. Unsupervised learning uses:",
        options: [
            "A) Labeled data",
            "B) Unlabeled data",
            "C) No data",
            "D) Sorted data"
        ],
        answer: 1,
        explanation: "Finds patterns without labels."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q23. Clustering groups:",
        options: [
            "A) Similar data",
            "B) Random data",
            "C) Numbers",
            "D) Code"
        ],
        answer: 0,
        explanation: "Groups similar items."
    },
    {
        topic: "Unsupervised Learning",
        question: "Q24. K-means is used for:",
        options: [
            "A) Classification",
            "B) Clustering",
            "C) Regression",
            "D) Sorting"
        ],
        answer: 1,
        explanation: "K-means forms clusters."
    },
    {
        topic: "Model Evaluation & Validation",
        question: "Q25. Accuracy measures:",
        options: [
            "A) Error",
            "B) Correct predictions",
            "C) Speed",
            "D) Data"
        ],
        answer: 1,
        explanation: "Accuracy = correct predictions / total."
    },
    {
        topic: "Authentication & Access Control",
        question: "Q21. Authorization means:",
        options: [
            "A) Login",
            "B) Access rights",
            "C) Password",
            "D) Encryption"
        ],
        answer: 1,
        explanation: "Defines permissions."
    },
    {
        topic: "Authentication & Access Control",
        question: "Q22. Which is strong authentication?",
        options: [
            "A) Password",
            "B) OTP",
            "C) Multi-factor authentication",
            "D) Username"
        ],
        answer: 2,
        explanation: "Uses multiple verification methods."
    },
    {
        topic: "Authentication & Access Control",
        question: "Q23. Which attack targets users via fake emails?",
        options: [
            "A) Virus",
            "B) Phishing",
            "C) SQL Injection",
            "D) XSS"
        ],
        answer: 1,
        explanation: "Phishing uses fake emails/websites."
    },
    {
        topic: "Authentication & Access Control",
        question: "Q24. Hashing is used for:",
        options: [
            "A) Encryption",
            "B) Password storage",
            "C) Networking",
            "D) UI"
        ],
        answer: 1,
        explanation: "Stores passwords securely."
    },
    {
        topic: "Secure Software Development",
        question: "Q25. Secure software development focuses on:",
        options: [
            "A) Speed",
            "B) Security during development",
            "C) UI design",
            "D) Testing only"
        ],
        answer: 1,
        explanation: "Security is integrated in all development phases."
    },
    {
        topic: "Secure Software Development",
        question: "Q26. Which practice prevents vulnerabilities?",
        options: [
            "A) Hardcoding passwords",
            "B) Code review",
            "C) Ignoring errors",
            "D) No testing"
        ],
        answer: 1,
        explanation: "Code review identifies security flaws."
    },
    {
        topic: "Secure Software Development",
        question: "Q27. Input validation helps to:",
        options: [
            "A) Increase speed",
            "B) Prevent attacks",
            "C) Store data",
            "D) Encrypt data"
        ],
        answer: 1,
        explanation: "Stops malicious input (e.g., SQL Injection)."
    },
    {
        topic: "Wireless & Mobile Security",
        question: "Q28. WPA2 is used for:",
        options: [
            "A) Database",
            "B) Wireless security",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Secures Wi-Fi networks."
    },
    {
        topic: "Wireless & Mobile Security",
        question: "Q29. Which is a mobile threat?",
        options: [
            "A) Virus",
            "B) Malware apps",
            "C) Phishing SMS",
            "D) All"
        ],
        answer: 3,
        explanation: "Mobile devices face multiple threats."
    },
    {
        topic: "Wireless & Mobile Security",
        question: "Q30. Bluetooth attacks occur due to:",
        options: [
            "A) Strong encryption",
            "B) Weak security",
            "C) Fast speed",
            "D) No network"
        ],
        answer: 1,
        explanation: "Weak security allows unauthorized access."
    },
    {
        topic: "Cloud & Virtualization Security",
        question: "Q31. Cloud security protects:",
        options: [
            "A) UI",
            "B) Data in cloud",
            "C) Code",
            "D) Browser"
        ],
        answer: 1,
        explanation: "Ensures safety of cloud-stored data."
    },
    {
        topic: "Cloud & Virtualization Security",
        question: "Q32. Virtualization isolates:",
        options: [
            "A) Network",
            "B) Virtual machines",
            "C) UI",
            "D) Code"
        ],
        answer: 1,
        explanation: "Each VM runs independently."
    },
    {
        topic: "Cloud & Virtualization Security",
        question: "Q33. Which is cloud threat?",
        options: [
            "A) Data breach",
            "B) Slow speed",
            "C) UI issue",
            "D) Coding error"
        ],
        answer: 0,
        explanation: "Data breaches are major cloud risk."
    },
    {
        topic: "Digital Forensics",
        question: "Q34. Digital forensics is used for:",
        options: [
            "A) Coding",
            "B) Investigating cyber crimes",
            "C) Testing",
            "D) UI design"
        ],
        answer: 1,
        explanation: "Analyzes digital evidence."
    },
    {
        topic: "Digital Forensics",
        question: "Q35. Evidence in forensics must be:",
        options: [
            "A) Deleted",
            "B) Preserved",
            "C) Modified",
            "D) Ignored"
        ],
        answer: 1,
        explanation: "Evidence integrity is critical."
    },
    {
        topic: "Digital Forensics",
        question: "Q36. Log files help in:",
        options: [
            "A) Coding",
            "B) Tracking activities",
            "C) UI design",
            "D) Deployment"
        ],
        answer: 1,
        explanation: "Logs record system events."
    },
    {
        topic: "Incident Response & Management",
        question: "Q37. Incident response means:",
        options: [
            "A) Prevent attack",
            "B) React to security incident",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Handles security breaches."
    },
    {
        topic: "Incident Response & Management",
        question: "Q38. First step in incident response:",
        options: [
            "A) Recovery",
            "B) Detection",
            "C) Eradication",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Identify incident first."
    },
    {
        topic: "Incident Response & Management",
        question: "Q39. Containment means:",
        options: [
            "A) Stop attack spread",
            "B) Delete data",
            "C) Restart system",
            "D) Ignore issue"
        ],
        answer: 0,
        explanation: "Limits damage."
    },
    {
        topic: "Security Monitoring & Auditing",
        question: "Q40. Monitoring tracks:",
        options: [
            "A) UI",
            "B) System activities",
            "C) Code",
            "D) Database"
        ],
        answer: 1,
        explanation: "Detects suspicious behavior."
    },
    {
        topic: "Security Monitoring & Auditing",
        question: "Q41. Auditing ensures:",
        options: [
            "A) Coding",
            "B) Compliance with policies",
            "C) Testing",
            "D) Deployment"
        ],
        answer: 1,
        explanation: "Verifies security standards."
    },
    {
        topic: "Security Monitoring & Auditing",
        question: "Q42. IDS stands for:",
        options: [
            "A) Internal Data System",
            "B) Intrusion Detection System",
            "C) Input Data System",
            "D) Internet Data System"
        ],
        answer: 1,
        explanation: "Detects unauthorized access."
    },
    {
        topic: "Cyber Laws & Ethics",
        question: "Q43. Cyber law deals with:",
        options: [
            "A) Coding",
            "B) Legal issues in cyberspace",
            "C) Testing",
            "D) UI"
        ],
        answer: 1,
        explanation: "Governs online activities."
    },
    {
        topic: "Cyber Laws & Ethics",
        question: "Q44. Ethical hacking means:",
        options: [
            "A) Illegal hacking",
            "B) Authorized security testing",
            "C) Data theft",
            "D) Virus creation"
        ],
        answer: 1,
        explanation: "Done to improve security."
    },
    {
        topic: "Cyber Laws & Ethics",
        question: "Q45. Privacy law protects:",
        options: [
            "A) Code",
            "B) User data",
            "C) UI",
            "D) Network"
        ],
        answer: 1,
        explanation: "Safeguards personal information."
    },
    {
        topic: "Emerging Trends in Cyber Security",
        question: "Q46. AI in cyber security is used for:",
        options: [
            "A) Coding",
            "B) Threat detection",
            "C) UI design",
            "D) Testing"
        ],
        answer: 1,
        explanation: "AI detects anomalies and threats."
    },
    {
        topic: "Emerging Trends in Cyber Security",
        question: "Q47. Zero Trust model means:",
        options: [
            "A) Trust all",
            "B) Trust none",
            "C) Trust network",
            "D) Trust users"
        ],
        answer: 1,
        explanation: "Always verify before access."
    },
    {
        topic: "Emerging Trends in Cyber Security",
        question: "Q48. Blockchain improves:",
        options: [
            "A) Speed",
            "B) Security & transparency",
            "C) UI",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Provides secure decentralized records."
    },
    {
        topic: "Emerging Trends in Cyber Security",
        question: "Q49. Which tool detects intrusion?",
        options: [
            "A) Firewall",
            "B) IDS",
            "C) Antivirus",
            "D) VPN"
        ],
        answer: 1,
        explanation: "IDS monitors and detects attacks."
    },
    {
        topic: "Emerging Trends in Cyber Security",
        question: "Q50. Which step removes attack completely?",
        options: [
            "A) Detection",
            "B) Containment",
            "C) Eradication",
            "D) Recovery"
        ],
        answer: 2,
        explanation: "Eradication eliminates threat."
    },
    {
        topic: "Introduction to Database Systems",
        question: "Q1. Database is:",
        options: [
            "A) Collection of programs",
            "B) Organized collection of data",
            "C) Hardware",
            "D) Network"
        ],
        answer: 1,
        explanation: "Database stores structured data."
    },
    {
        topic: "Introduction to Database Systems",
        question: "Q2. DBMS stands for:",
        options: [
            "A) Data Base Management System",
            "B) Database Management System",
            "C) Data Backup Management System",
            "D) Data Binary Management System"
        ],
        answer: 1,
        explanation: "DBMS manages databases."
    },
    {
        topic: "Database System Architecture",
        question: "Q3. Three-level architecture includes:",
        options: [
            "A) Internal, External, Physical",
            "B) External, Conceptual, Internal",
            "C) Logical, Physical, Virtual",
            "D) User, System, Hardware"
        ],
        answer: 1,
        explanation: "Separates user view from physical storage."
    },
    {
        topic: "Database System Architecture",
        question: "Q4. External level defines:",
        options: [
            "A) Storage",
            "B) User view",
            "C) Data structure",
            "D) Schema"
        ],
        answer: 1,
        explanation: "Shows data to users."
    },
    {
        topic: "Data Models",
        question: "Q5. Which is NOT a data model?",
        options: [
            "A) Relational",
            "B) Hierarchical",
            "C) Network",
            "D) HTML"
        ],
        answer: 3,
        explanation: "HTML is markup language, not data model."
    },
    {
        topic: "Data Models",
        question: "Q6. Relational model uses:",
        options: [
            "A) Graphs",
            "B) Tables",
            "C) Trees",
            "D) Arrays"
        ],
        answer: 1,
        explanation: "Data is stored in tables."
    },
    {
        topic: "Relational Database Concepts",
        question: "Q7. Tuple means:",
        options: [
            "A) Column",
            "B) Row",
            "C) Table",
            "D) Key"
        ],
        answer: 1,
        explanation: "Tuple = row in table."
    },
    {
        topic: "Relational Database Concepts",
        question: "Q8. Attribute means:",
        options: [
            "A) Row",
            "B) Column",
            "C) Table",
            "D) Key"
        ],
        answer: 1,
        explanation: "Attribute = column."
    },
    {
        topic: "Relational Database Concepts",
        question: "Q9. Primary key must be:",
        options: [
            "A) Duplicate",
            "B) Unique",
            "C) Null",
            "D) Random"
        ],
        answer: 1,
        explanation: "Identifies each record uniquely."
    },
    {
        topic: "Relational Algebra & Calculus",
        question: "Q10. Selection operation is:",
        options: [
            "A) σ (Sigma)",
            "B) π (Pi)",
            "C) ∪ (Union)",
            "D) − (Difference)"
        ],
        answer: 0,
        explanation: "Selects rows based on condition."
    },
    {
        topic: "Relational Algebra & Calculus",
        question: "Q11. Projection operation is:",
        options: [
            "A) σ (Sigma)",
            "B) π (Pi)",
            "C) ∪ (Union)",
            "D) × (Cross Product)"
        ],
        answer: 1,
        explanation: "Selects specific columns."
    },
    {
        topic: "Structured Query Language (SQL)",
        question: "Q12. SQL is used for:",
        options: [
            "A) Styling",
            "B) Querying database",
            "C) Programming",
            "D) Networking"
        ],
        answer: 1,
        explanation: "SQL manages database data."
    },
    {
        topic: "Structured Query Language (SQL)",
        question: "Q13. Which command retrieves data?",
        options: [
            "A) INSERT",
            "B) UPDATE",
            "C) SELECT",
            "D) DELETE"
        ],
        answer: 2,
        explanation: "SELECT fetches data."
    },
    {
        topic: "Structured Query Language (SQL)",
        question: "Q14. What is output? SELECT COUNT(*) FROM students;",
        options: [
            "A) Number of columns",
            "B) Number of rows",
            "C) Error",
            "D) Data"
        ],
        answer: 1,
        explanation: "COUNT(*) returns total rows."
    },
    {
        topic: "Advanced SQL",
        question: "Q15. JOIN is used to:",
        options: [
            "A) Delete data",
            "B) Combine tables",
            "C) Insert data",
            "D) Update data"
        ],
        answer: 1,
        explanation: "JOIN merges data from tables."
    },
    {
        topic: "Advanced SQL",
        question: "Q16. Which JOIN returns all records from left table?",
        options: [
            "A) INNER JOIN",
            "B) RIGHT JOIN",
            "C) LEFT JOIN",
            "D) FULL JOIN"
        ],
        answer: 2,
        explanation: "LEFT JOIN keeps all left table records."
    },
    {
        topic: "Advanced SQL",
        question: "Q17. GROUP BY is used for:",
        options: [
            "A) Sorting",
            "B) Aggregation",
            "C) Filtering",
            "D) Joining"
        ],
        answer: 1,
        explanation: "Groups rows for aggregate functions."
    },
    {
        topic: "Database Design & Normalization",
        question: "Q18. Normalization reduces:",
        options: [
            "A) Speed",
            "B) Redundancy",
            "C) Data",
            "D) Queries"
        ],
        answer: 1,
        explanation: "Removes duplicate data."
    },
    {
        topic: "Database Design & Normalization",
        question: "Q19. First Normal Form (1NF) requires:",
        options: [
            "A) No redundancy",
            "B) Atomic values",
            "C) No dependency",
            "D) No keys"
        ],
        answer: 1,
        explanation: "Attributes must be indivisible."
    },
    {
        topic: "Database Design & Normalization",
        question: "Q20. 2NF removes:",
        options: [
            "A) Partial dependency",
            "B) Full dependency",
            "C) Transitive dependency",
            "D) Keys"
        ],
        answer: 0,
        explanation: "Removes partial dependency."
    },
    {
        topic: "Transaction Management",
        question: "Q21. Transaction is:",
        options: [
            "A) Single query",
            "B) Group of operations",
            "C) Table",
            "D) Column"
        ],
        answer: 1,
        explanation: "Executes as one unit."
    },
    {
        topic: "Transaction Management",
        question: "Q22. ACID stands for:",
        options: [
            "A) Atomicity, Consistency, Isolation, Durability",
            "B) Access, Control, Integrity, Data",
            "C) Atomic, Control, Isolation, Data",
            "D) None"
        ],
        answer: 0,
        explanation: "Ensures reliable transactions."
    },
    {
        topic: "Transaction Management",
        question: "Q23. Atomicity means:",
        options: [
            "A) Partial execution",
            "B) All or nothing",
            "C) Fast execution",
            "D) Safe execution"
        ],
        answer: 1,
        explanation: "Transaction fully completes or fails."
    },
    {
        topic: "Transaction Management",
        question: "Q24. Which SQL clause filters grouped data?",
        options: [
            "A) WHERE",
            "B) GROUP BY",
            "C) HAVING",
            "D) ORDER BY"
        ],
        answer: 2,
        explanation: "HAVING works with groups."
    },
    {
        topic: "Transaction Management",
        question: "Q25. Which key references another table?",
        options: [
            "A) Primary key",
            "B) Foreign key",
            "C) Candidate key",
            "D) Super key"
        ],
        answer: 1,
        explanation: "Links tables together."
    },
    {
        topic: "Concurrency Control",
        question: "Q26. Concurrency control ensures:",
        options: [
            "A) Fast queries",
            "B) Data consistency",
            "C) Data storage",
            "D) UI design"
        ],
        answer: 1,
        explanation: "Maintains consistency with multiple users."
    },
    {
        topic: "Concurrency Control",
        question: "Q27. Which problem occurs due to concurrent transactions?",
        options: [
            "A) Deadlock",
            "B) Compilation",
            "C) Sorting",
            "D) Indexing"
        ],
        answer: 0,
        explanation: "Deadlock happens when transactions wait on each other."
    },
    {
        topic: "Concurrency Control",
        question: "Q28. Locking is used to:",
        options: [
            "A) Speed system",
            "B) Control access to data",
            "C) Delete data",
            "D) Store data"
        ],
        answer: 1,
        explanation: "Prevents conflicts in transactions."
    },
    {
        topic: "Recovery Management",
        question: "Q29. Recovery ensures:",
        options: [
            "A) Fast queries",
            "B) Data restoration after failure",
            "C) UI design",
            "D) Indexing"
        ],
        answer: 1,
        explanation: "Restores database after crash."
    },
    {
        topic: "Recovery Management",
        question: "Q30. Checkpoint is used for:",
        options: [
            "A) Backup",
            "B) Saving database state",
            "C) Query",
            "D) Locking"
        ],
        answer: 1,
        explanation: "Helps in faster recovery."
    },
    {
        topic: "Recovery Management",
        question: "Q31. Log file stores:",
        options: [
            "A) Data",
            "B) Transactions",
            "C) Queries",
            "D) Tables"
        ],
        answer: 1,
        explanation: "Records all operations."
    },
    {
        topic: "Indexing & File Organization",
        question: "Q32. Index is used to:",
        options: [
            "A) Store data",
            "B) Speed up search",
            "C) Delete data",
            "D) Encrypt data"
        ],
        answer: 1,
        explanation: "Improves query performance."
    },
    {
        topic: "Indexing & File Organization",
        question: "Q33. Primary index is based on:",
        options: [
            "A) Non-key",
            "B) Primary key",
            "C) Foreign key",
            "D) Random key"
        ],
        answer: 1,
        explanation: "Built on primary key."
    },
    {
        topic: "Indexing & File Organization",
        question: "Q34. Which structure is used in indexing?",
        options: [
            "A) Stack",
            "B) B-tree",
            "C) Queue",
            "D) Array"
        ],
        answer: 1,
        explanation: "B-trees are efficient for indexing."
    },
    {
        topic: "Query Processing & Optimization",
        question: "Q35. Query optimization aims to:",
        options: [
            "A) Slow query",
            "B) Improve performance",
            "C) Delete data",
            "D) Store data"
        ],
        answer: 1,
        explanation: "Finds best execution plan."
    },
    {
        topic: "Query Processing & Optimization",
        question: "Q36. Execution plan is:",
        options: [
            "A) Query",
            "B) Strategy to execute query",
            "C) Table",
            "D) Index"
        ],
        answer: 1,
        explanation: "DBMS decides how to run query."
    },
    {
        topic: "Query Processing & Optimization",
        question: "Q37. Which improves query speed?",
        options: [
            "A) No index",
            "B) Indexing",
            "C) Large data",
            "D) Slow server"
        ],
        answer: 1,
        explanation: "Indexing speeds up retrieval."
    },
    {
        topic: "Database Security",
        question: "Q38. Database security protects:",
        options: [
            "A) UI",
            "B) Data",
            "C) Code",
            "D) Server"
        ],
        answer: 1,
        explanation: "Prevents unauthorized access."
    },
    {
        topic: "Database Security",
        question: "Q39. Authorization in DB means:",
        options: [
            "A) Login",
            "B) Access control",
            "C) Encryption",
            "D) Backup"
        ],
        answer: 1,
        explanation: "Defines user permissions."
    },
    {
        topic: "Database Security",
        question: "Q40. Which attack targets DB?",
        options: [
            "A) XSS",
            "B) SQL Injection",
            "C) Phishing",
            "D) Virus"
        ],
        answer: 1,
        explanation: "Exploits database queries."
    },
    {
        topic: "Distributed Databases",
        question: "Q41. Distributed database stores data:",
        options: [
            "A) Single location",
            "B) Multiple locations",
            "C) Local system",
            "D) RAM"
        ],
        answer: 1,
        explanation: "Data is spread across sites."
    },
    {
        topic: "Distributed Databases",
        question: "Q42. Advantage of distributed DB:",
        options: [
            "A) Low reliability",
            "B) High availability",
            "C) Slow performance",
            "D) Complex UI"
        ],
        answer: 1,
        explanation: "Improves availability and fault tolerance."
    },
    {
        topic: "Distributed Databases",
        question: "Q43. Data replication means:",
        options: [
            "A) Delete data",
            "B) Copy data across sites",
            "C) Encrypt data",
            "D) Store locally"
        ],
        answer: 1,
        explanation: "Improves reliability."
    },
    {
        topic: "NoSQL & Modern Databases",
        question: "Q44. NoSQL stands for:",
        options: [
            "A) No SQL",
            "B) Not Only SQL",
            "C) New SQL",
            "D) Non Structured Query"
        ],
        answer: 1,
        explanation: "Supports flexible data models."
    },
    {
        topic: "NoSQL & Modern Databases",
        question: "Q45. Which is NoSQL database?",
        options: [
            "A) MySQL",
            "B) Oracle",
            "C) MongoDB",
            "D) SQL Server"
        ],
        answer: 2,
        explanation: "MongoDB is document-based."
    },
    {
        topic: "NoSQL & Modern Databases",
        question: "Q46. NoSQL is best for:",
        options: [
            "A) Structured data only",
            "B) Big data",
            "C) Small data",
            "D) Tables"
        ],
        answer: 1,
        explanation: "Handles large-scale unstructured data."
    },
    {
        topic: "Data Warehousing & Data Mining",
        question: "Q47. Data warehouse stores:",
        options: [
            "A) Current data",
            "B) Historical data",
            "C) Random data",
            "D) UI data"
        ],
        answer: 1,
        explanation: "Used for analysis."
    },
    {
        topic: "Data Warehousing & Data Mining",
        question: "Q48. Data mining is used for:",
        options: [
            "A) Storage",
            "B) Extracting patterns",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Finds useful insights."
    },
    {
        topic: "Data Warehousing & Data Mining",
        question: "Q49. OLAP is used for:",
        options: [
            "A) Transaction",
            "B) Analysis",
            "C) Storage",
            "D) Coding"
        ],
        answer: 1,
        explanation: "Supports analytical queries."
    },
    {
        topic: "Data Warehousing & Data Mining",
        question: "Q50. Which problem occurs when two transactions wait for each other?",
        options: [
            "A) Starvation",
            "B) Deadlock",
            "C) Crash",
            "D) Delay"
        ],
        answer: 1,
        explanation: "Circular waiting leads to deadlock."
    },
    {
        topic: "Data Warehousing & Data Mining",
        question: "Q51. Which improves both speed and performance?",
        options: [
            "A) Indexing",
            "B) Deletion",
            "C) Backup",
            "D) Logging"
        ],
        answer: 0,
        explanation: "Indexing optimizes queries."
    },
    {
        topic: "Introduction to Problem Solving",
        question: "Q1. Problem solving involves:",
        options: [
            "A) Coding only",
            "B) Understanding + solution design",
            "C) Testing only",
            "D) Debugging only"
        ],
        answer: 1,
        explanation: "Includes analysis and solution steps."
    },
    {
        topic: "Introduction to Problem Solving",
        question: "Q2. First step in problem solving is:",
        options: [
            "A) Coding",
            "B) Testing",
            "C) Understanding problem",
            "D) Debugging"
        ],
        answer: 2,
        explanation: "Clear understanding is essential."
    },
    {
        topic: "Introduction to Problem Solving",
        question: "Q3. Which skill is most important?",
        options: [
            "A) Typing speed",
            "B) Logical thinking",
            "C) Drawing",
            "D) Writing"
        ],
        answer: 1,
        explanation: "Logic is key for solving problems."
    },
    {
        topic: "Problem Understanding & Analysis",
        question: "Q4. Problem analysis includes:",
        options: [
            "A) Coding",
            "B) Breaking problem into parts",
            "C) Testing",
            "D) Deployment"
        ],
        answer: 1,
        explanation: "Decomposition simplifies problems."
    },
    {
        topic: "Problem Understanding & Analysis",
        question: "Q5. Input-output analysis means:",
        options: [
            "A) Writing code",
            "B) Identifying inputs and outputs",
            "C) Testing",
            "D) Debugging"
        ],
        answer: 1,
        explanation: "Defines what goes in and comes out."
    },
    {
        topic: "Problem Understanding & Analysis",
        question: "Q6. Constraints refer to:",
        options: [
            "A) Code",
            "B) Limitations",
            "C) Output",
            "D) Input"
        ],
        answer: 1,
        explanation: "Restrictions in problem."
    },
    {
        topic: "Logical Reasoning Fundamentals",
        question: "Q7. Which is a logical operator?",
        options: [
            "A) +",
            "B) &&",
            "C) =",
            "D) /"
        ],
        answer: 1,
        explanation: "AND operator is logical."
    },
    {
        topic: "Logical Reasoning Fundamentals",
        question: "Q8. Statement: 'All A are B, some B are C' → Conclusion:",
        options: [
            "A) All A are C",
            "B) Some A are C",
            "C) None",
            "D) Cannot determine"
        ],
        answer: 3,
        explanation: "No direct relation between A and C."
    },
    {
        topic: "Logical Reasoning Fundamentals",
        question: "Q9. Odd one out: 2, 4, 8, 16, 18",
        options: [
            "A) 2",
            "B) 4",
            "C) 16",
            "D) 18"
        ],
        answer: 3,
        explanation: "Others are powers of 2."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q10. Algorithm must be:",
        options: [
            "A) Infinite",
            "B) Finite",
            "C) Random",
            "D) Complex"
        ],
        answer: 1,
        explanation: "Must terminate after steps."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q11. Flowchart uses:",
        options: [
            "A) Code",
            "B) Symbols",
            "C) Text",
            "D) Tables"
        ],
        answer: 1,
        explanation: "Visual representation of logic."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q12. What is output? x = 5; if x > 3: print(\"Yes\") else: print(\"No\")",
        options: [
            "A) No",
            "B) Yes",
            "C) Error",
            "D) Nothing"
        ],
        answer: 1,
        explanation: "Condition is true."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q13. Abstraction means:",
        options: [
            "A) Showing details",
            "B) Hiding complexity",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Shows only important features."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q14. Binary system uses:",
        options: [
            "A) 0–9",
            "B) 0 and 1",
            "C) A–Z",
            "D) Symbols"
        ],
        answer: 1,
        explanation: "Binary uses two digits."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q15. Which is high-level representation?",
        options: [
            "A) Machine code",
            "B) Assembly",
            "C) Pseudocode",
            "D) Binary"
        ],
        answer: 2,
        explanation: "Pseudocode is human-readable."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q16. Which is NOT a problem-solving step?",
        options: [
            "A) Understanding",
            "B) Planning",
            "C) Guessing",
            "D) Evaluating"
        ],
        answer: 2,
        explanation: "Guessing is not structured approach."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q17. If a problem has multiple solutions, best solution is:",
        options: [
            "A) Longest",
            "B) Fastest & efficient",
            "C) Easiest",
            "D) Random"
        ],
        answer: 1,
        explanation: "Efficiency is key."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q18. What is output? for i in range(3): print(i)",
        options: [
            "A) 1 2 3",
            "B) 0 1 2",
            "C) 0 1 2 3",
            "D) Error"
        ],
        answer: 1,
        explanation: "Range starts from 0 to n-1."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q19. Which represents decision making?",
        options: [
            "A) Loop",
            "B) Sequence",
            "C) Selection",
            "D) Array"
        ],
        answer: 2,
        explanation: "Selection uses conditions."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q20. If all cats are animals and some animals are black →",
        options: [
            "A) All cats are black",
            "B) Some cats are black",
            "C) Cannot conclude",
            "D) All animals are cats"
        ],
        answer: 2,
        explanation: "No direct relation."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q21. Time complexity mainly measures:",
        options: [
            "A) Memory",
            "B) Speed",
            "C) Code size",
            "D) Output"
        ],
        answer: 1,
        explanation: "Measures execution time."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q22. Which structure repeats execution?",
        options: [
            "A) Sequence",
            "B) Selection",
            "C) Loop",
            "D) Function"
        ],
        answer: 2,
        explanation: "Loops repeat instructions."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q23. Best way to solve complex problem:",
        options: [
            "A) Ignore",
            "B) Divide into smaller parts",
            "C) Code directly",
            "D) Random steps"
        ],
        answer: 1,
        explanation: "Divide & conquer strategy."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q24. What is output? x = 10; if x < 5: print(\"A\") elif x < 15: print(\"B\") else: print(\"C\")",
        options: [
            "A) A",
            "B) B",
            "C) C",
            "D) Error"
        ],
        answer: 1,
        explanation: "Second condition is true."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q25. Which is NOT data representation?",
        options: [
            "A) Binary",
            "B) Decimal",
            "C) Algorithm",
            "D) Hexadecimal"
        ],
        answer: 2,
        explanation: "Algorithm is logic, not data format."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q26. Which is most abstract?",
        options: [
            "A) Machine code",
            "B) Assembly",
            "C) High-level language",
            "D) Binary"
        ],
        answer: 2,
        explanation: "Closest to human language."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q27. Which step comes after algorithm?",
        options: [
            "A) Coding",
            "B) Understanding",
            "C) Testing",
            "D) Debugging"
        ],
        answer: 0,
        explanation: "Algorithm is implemented in code."
    },
    {
        topic: "Algorithms & Flow Control",
        question: "Q28. Flowchart decision symbol is:",
        options: [
            "A) Rectangle",
            "B) Diamond",
            "C) Circle",
            "D) Arrow"
        ],
        answer: 1,
        explanation: "Diamond represents decision."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q29. Which is example of abstraction?",
        options: [
            "A) Car engine details",
            "B) Driving interface",
            "C) Machine code",
            "D) Binary"
        ],
        answer: 1,
        explanation: "User sees only controls."
    },
    {
        topic: "Logical Reasoning Fundamentals",
        question: "Q30. Logical AND returns true when:",
        options: [
            "A) One condition true",
            "B) Both conditions true",
            "C) Both false",
            "D) None"
        ],
        answer: 1,
        explanation: "AND requires all true."
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q31. Series: 2, 6, 12, 20, ?",
        options: [
            "A) 28",
            "B) 30",
            "C) 32",
            "D) 36"
        ],
        answer: 1,
        explanation: "Pattern: +4, +6, +8, +10 → next +12 = 30"
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q32. Find next: A, C, F, J, O, ?",
        options: [
            "A) S",
            "B) T",
            "C) U",
            "D) V"
        ],
        answer: 2,
        explanation: "+2, +3, +4, +5 → next +6 = U"
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q33. Generalization means:",
        options: [
            "A) Specific solution",
            "B) Broad solution",
            "C) Random solution",
            "D) Code"
        ],
        answer: 1,
        explanation: "Applies solution to wider cases."
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q34. If x + y = 10 and x = 4, y = ?",
        options: [
            "A) 4",
            "B) 5",
            "C) 6",
            "D) 7"
        ],
        answer: 2,
        explanation: "10 – 4 = 6"
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q35. 20% of 150 = ?",
        options: [
            "A) 20",
            "B) 25",
            "C) 30",
            "D) 35"
        ],
        answer: 2,
        explanation: "0.20 × 150 = 30"
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q36. If 5 workers do work in 10 days, 10 workers take:",
        options: [
            "A) 10 days",
            "B) 5 days",
            "C) 20 days",
            "D) 2 days"
        ],
        answer: 1,
        explanation: "Work is inversely proportional."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q37. Algorithm should be:",
        options: [
            "A) Infinite",
            "B) Finite",
            "C) Random",
            "D) Complex"
        ],
        answer: 1,
        explanation: "Must terminate."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q38. Which step is repeated?",
        options: [
            "A) Sequence",
            "B) Selection",
            "C) Iteration",
            "D) Decision"
        ],
        answer: 2,
        explanation: "Iteration = loop."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q39. Best approach for large problem:",
        options: [
            "A) Ignore",
            "B) Divide & conquer",
            "C) Random",
            "D) Code directly"
        ],
        answer: 1,
        explanation: "Break into smaller parts."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q40. Critical thinking involves:",
        options: [
            "A) Guessing",
            "B) Analyzing",
            "C) Ignoring",
            "D) Coding"
        ],
        answer: 1,
        explanation: "Logical evaluation of options."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q41. Best decision is based on:",
        options: [
            "A) Emotion",
            "B) Logic",
            "C) Guess",
            "D) Luck"
        ],
        answer: 1,
        explanation: "Decisions should be rational."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q42. Which is bias?",
        options: [
            "A) Logical reasoning",
            "B) Unfair judgment",
            "C) Data analysis",
            "D) Coding"
        ],
        answer: 1,
        explanation: "Bias leads to wrong decisions."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q43. Debugging means:",
        options: [
            "A) Writing code",
            "B) Fixing errors",
            "C) Testing",
            "D) Deploying"
        ],
        answer: 1,
        explanation: "Removes bugs."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q44. Syntax error occurs when:",
        options: [
            "A) Logic wrong",
            "B) Code format wrong",
            "C) Output wrong",
            "D) Input wrong"
        ],
        answer: 1,
        explanation: "Violates language rules."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q45. Logical error results in:",
        options: [
            "A) Crash",
            "B) Wrong output",
            "C) No execution",
            "D) Compile error"
        ],
        answer: 1,
        explanation: "Code runs but gives wrong result."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q46. O(1) means:",
        options: [
            "A) Linear time",
            "B) Constant time",
            "C) Log time",
            "D) Quadratic"
        ],
        answer: 1,
        explanation: "Independent of input size."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q47. Which is fastest?",
        options: [
            "A) O(n²)",
            "B) O(n log n)",
            "C) O(log n)",
            "D) O(n)"
        ],
        answer: 2,
        explanation: "Logarithmic is fastest here."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q48. Which is worst?",
        options: [
            "A) O(1)",
            "B) O(n)",
            "C) O(n²)",
            "D) O(log n)"
        ],
        answer: 2,
        explanation: "Quadratic grows fastest."
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q49. Output? print(3 * 2 ** 2)",
        options: [
            "A) 36",
            "B) 12",
            "C) 9",
            "D) 18"
        ],
        answer: 1,
        explanation: "2² = 4 → 3×4 = 12"
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q50. Output? x = [1,2,3]; print(len(x))",
        options: [
            "A) 2",
            "B) 3",
            "C) 4",
            "D) Error"
        ],
        answer: 1,
        explanation: "List length is 3."
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q51. Which structure makes decision?",
        options: [
            "A) Loop",
            "B) If-else",
            "C) Function",
            "D) Array"
        ],
        answer: 1,
        explanation: "Conditional branching."
    },
    {
        topic: "Data-Driven Problem Solving",
        question: "Q52. Data-driven decisions rely on:",
        options: [
            "A) Guess",
            "B) Data",
            "C) Opinion",
            "D) Luck"
        ],
        answer: 1,
        explanation: "Based on facts."
    },
    {
        topic: "Data-Driven Problem Solving",
        question: "Q53. Visualization helps to:",
        options: [
            "A) Store data",
            "B) Understand data",
            "C) Delete data",
            "D) Encrypt data"
        ],
        answer: 1,
        explanation: "Graphs show insights."
    },
    {
        topic: "Data-Driven Problem Solving",
        question: "Q54. Which tool analyzes data?",
        options: [
            "A) Excel",
            "B) Python",
            "C) SQL",
            "D) All"
        ],
        answer: 3,
        explanation: "All used in data analysis."
    },
    {
        topic: "Creative & Innovative Thinking",
        question: "Q55. Creativity involves:",
        options: [
            "A) Copying",
            "B) New ideas",
            "C) Testing",
            "D) Coding"
        ],
        answer: 1,
        explanation: "Generates new solutions."
    },
    {
        topic: "Creative & Innovative Thinking",
        question: "Q56. Innovation means:",
        options: [
            "A) Old ideas",
            "B) Applying new ideas",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Practical implementation."
    },
    {
        topic: "Real-World Problem Solving",
        question: "Q57. Real-world problems require:",
        options: [
            "A) Theory only",
            "B) Practical solutions",
            "C) Coding only",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Must be applicable."
    },
    {
        topic: "Real-World Problem Solving",
        question: "Q58. Constraints in real-world are:",
        options: [
            "A) Ignored",
            "B) Important",
            "C) Optional",
            "D) Random"
        ],
        answer: 1,
        explanation: "Must consider limits."
    },
    {
        topic: "Communication & Documentation",
        question: "Q59. Documentation helps:",
        options: [
            "A) Confuse users",
            "B) Understand solution",
            "C) Delete code",
            "D) Speed program"
        ],
        answer: 1,
        explanation: "Explains system clearly."
    },
    {
        topic: "Communication & Documentation",
        question: "Q60. Good communication means:",
        options: [
            "A) Complex explanation",
            "B) Clear explanation",
            "C) Long explanation",
            "D) No explanation"
        ],
        answer: 1,
        explanation: "Clarity is key."
    },
    {
        topic: "Programming Output",
        question: "Q61. Output? print(bool(0), bool(1))",
        options: [
            "A) True False",
            "B) False True",
            "C) True True",
            "D) False False"
        ],
        answer: 1,
        explanation: "0 → False, non-zero → True."
    },
    {
        topic: "Programming Output",
        question: "Q62. Output? x = 5; x += 3; print(x)",
        options: [
            "A) 5",
            "B) 8",
            "C) 15",
            "D) Error"
        ],
        answer: 1,
        explanation: "x = x + 3"
    },
    {
        topic: "Efficiency & Logic",
        question: "Q63. Which improves efficiency?",
        options: [
            "A) More loops",
            "B) Better algorithm",
            "C) Larger input",
            "D) More memory"
        ],
        answer: 1,
        explanation: "Efficient algorithm reduces time."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q64. Which is example of abstraction?",
        options: [
            "A) Binary code",
            "B) UI design",
            "C) Machine code",
            "D) Assembly"
        ],
        answer: 1,
        explanation: "UI hides complexity."
    },
    {
        topic: "Evaluation & Testing",
        question: "Q65. Which step evaluates solution?",
        options: [
            "A) Planning",
            "B) Testing",
            "C) Coding",
            "D) Input"
        ],
        answer: 1,
        explanation: "Testing checks correctness."
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q66. Series: 3, 9, 27, 81, ?",
        options: [
            "A) 162",
            "B) 243",
            "C) 324",
            "D) 729"
        ],
        answer: 1,
        explanation: "Multiplying by 3 each time."
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q67. Series: 1, 4, 9, 16, 25, ?",
        options: [
            "A) 30",
            "B) 36",
            "C) 49",
            "D) 64"
        ],
        answer: 1,
        explanation: "Perfect squares → 6² = 36."
    },
    {
        topic: "Pattern Recognition & Generalization",
        question: "Q68. Odd one out: Apple, Banana, Carrot, Mango",
        options: [
            "A) Apple",
            "B) Banana",
            "C) Carrot",
            "D) Mango"
        ],
        answer: 2,
        explanation: "Carrot is a vegetable."
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q69. If 2x = 10, x = ?",
        options: [
            "A) 2",
            "B) 3",
            "C) 5",
            "D) 10"
        ],
        answer: 2,
        explanation: "x = 10/2 = 5."
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q70. 15% of 200 = ?",
        options: [
            "A) 20",
            "B) 25",
            "C) 30",
            "D) 35"
        ],
        answer: 2,
        explanation: "0.15 × 200 = 30."
    },
    {
        topic: "Mathematical & Quantitative Reasoning",
        question: "Q71. Ratio 2:3 = ?",
        options: [
            "A) 0.5",
            "B) 0.66",
            "C) 0.75",
            "D) 1.5"
        ],
        answer: 1,
        explanation: "2 ÷ 3 ≈ 0.66."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q72. Best case complexity means:",
        options: [
            "A) Worst performance",
            "B) Average performance",
            "C) Minimum time",
            "D) Maximum time"
        ],
        answer: 2,
        explanation: "Best case = fastest execution."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q73. Which is a deterministic algorithm?",
        options: [
            "A) Random output",
            "B) Same input → same output",
            "C) Infinite loop",
            "D) Undefined"
        ],
        answer: 1,
        explanation: "Always produces same result."
    },
    {
        topic: "Algorithmic Thinking",
        question: "Q74. Recursion means:",
        options: [
            "A) Loop",
            "B) Function calling itself",
            "C) Condition",
            "D) Variable"
        ],
        answer: 1,
        explanation: "Self-calling function."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q75. Which is rational decision?",
        options: [
            "A) Emotional",
            "B) Logical",
            "C) Random",
            "D) Guess"
        ],
        answer: 1,
        explanation: "Based on reasoning."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q76. Which improves decision making?",
        options: [
            "A) Bias",
            "B) Data",
            "C) Guessing",
            "D) Assumption"
        ],
        answer: 1,
        explanation: "Data-driven decisions are better."
    },
    {
        topic: "Critical Thinking & Decision Making",
        question: "Q77. Which is an assumption?",
        options: [
            "A) Proven fact",
            "B) Unverified belief",
            "C) Data",
            "D) Logic"
        ],
        answer: 1,
        explanation: "Not confirmed."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q78. Runtime error occurs:",
        options: [
            "A) Before execution",
            "B) During execution",
            "C) After execution",
            "D) Compile time"
        ],
        answer: 1,
        explanation: "Happens while program runs."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q79. Infinite loop causes:",
        options: [
            "A) Fast execution",
            "B) Program never ends",
            "C) Error",
            "D) Output"
        ],
        answer: 1,
        explanation: "Loop runs forever."
    },
    {
        topic: "Debugging & Error Analysis",
        question: "Q80. Which tool helps debugging?",
        options: [
            "A) Compiler",
            "B) Debugger",
            "C) Editor",
            "D) OS"
        ],
        answer: 1,
        explanation: "Used to trace errors."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q81. O(n) means:",
        options: [
            "A) Constant",
            "B) Linear",
            "C) Logarithmic",
            "D) Quadratic"
        ],
        answer: 1,
        explanation: "Time grows with input size."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q82. O(n log n) is typical for:",
        options: [
            "A) Linear search",
            "B) Merge sort",
            "C) Bubble sort",
            "D) Constant"
        ],
        answer: 1,
        explanation: "Efficient sorting algorithm."
    },
    {
        topic: "Complexity & Efficiency Awareness",
        question: "Q83. Which is NOT efficient?",
        options: [
            "A) O(1)",
            "B) O(log n)",
            "C) O(n²)",
            "D) O(n)"
        ],
        answer: 2,
        explanation: "Quadratic is slow."
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q84. Output? print(10 // 3)",
        options: [
            "A) 3.33",
            "B) 3",
            "C) 4",
            "D) Error"
        ],
        answer: 1,
        explanation: "Integer division."
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q85. Output? print(\"Hi\" * 2)",
        options: [
            "A) HiHi",
            "B) Hi 2",
            "C) Error",
            "D) 2Hi"
        ],
        answer: 0,
        explanation: "String repetition."
    },
    {
        topic: "Problem Solving Using Programming",
        question: "Q86. Which is best structure for repetition?",
        options: [
            "A) If",
            "B) Loop",
            "C) Function",
            "D) Array"
        ],
        answer: 1,
        explanation: "Loops handle repetition."
    },
    {
        topic: "Data-Driven Problem Solving",
        question: "Q87. Data analysis helps in:",
        options: [
            "A) Guessing",
            "B) Decision making",
            "C) Coding",
            "D) Testing"
        ],
        answer: 1,
        explanation: "Provides insights."
    },
    {
        topic: "Data-Driven Problem Solving",
        question: "Q88. Which is structured data?",
        options: [
            "A) Image",
            "B) Table",
            "C) Video",
            "D) Audio"
        ],
        answer: 1,
        explanation: "Organized in rows/columns."
    },
    {
        topic: "Creative & Innovative Thinking",
        question: "Q89. Brainstorming is used for:",
        options: [
            "A) Testing",
            "B) Idea generation",
            "C) Coding",
            "D) Debugging"
        ],
        answer: 1,
        explanation: "Generates creative ideas."
    },
    {
        topic: "Creative & Innovative Thinking",
        question: "Q90. Innovation focuses on:",
        options: [
            "A) Old methods",
            "B) New solutions",
            "C) Errors",
            "D) Code"
        ],
        answer: 1,
        explanation: "Improves existing systems."
    },
    {
        topic: "Real-World Problem Solving",
        question: "Q91. Real-world solutions must be:",
        options: [
            "A) Theoretical",
            "B) Practical",
            "C) Complex",
            "D) Random"
        ],
        answer: 1,
        explanation: "Must work in real life."
    },
    {
        topic: "Real-World Problem Solving",
        question: "Q92. Which is a constraint?",
        options: [
            "A) Freedom",
            "B) Limitation",
            "C) Data",
            "D) Output"
        ],
        answer: 1,
        explanation: "Restricts solution."
    },
    {
        topic: "Communication & Documentation",
        question: "Q93. Good documentation is:",
        options: [
            "A) Complex",
            "B) Clear",
            "C) Long",
            "D) Confusing"
        ],
        answer: 1,
        explanation: "Should be easy to understand."
    },
    {
        topic: "Communication & Documentation",
        question: "Q94. Flowchart helps in:",
        options: [
            "A) Coding",
            "B) Visualization",
            "C) Testing",
            "D) Debugging"
        ],
        answer: 1,
        explanation: "Represents logic visually."
    },
    {
        topic: "Advanced Programming Output",
        question: "Q95. Output? print(bool(\"False\"))",
        options: [
            "A) False",
            "B) True",
            "C) Error",
            "D) None"
        ],
        answer: 1,
        explanation: "Non-empty string → True."
    },
    {
        topic: "Advanced Programming Output",
        question: "Q96. Output? x = [1,2,3]; x.append([4,5]); print(len(x))",
        options: [
            "A) 3",
            "B) 4",
            "C) 5",
            "D) 6"
        ],
        answer: 1,
        explanation: "List inside list → length = 4."
    },
    {
        topic: "Efficiency & Performance",
        question: "Q97. Which reduces time complexity?",
        options: [
            "A) More loops",
            "B) Efficient algorithm",
            "C) Large input",
            "D) Slow CPU"
        ],
        answer: 1,
        explanation: "Better logic reduces time."
    },
    {
        topic: "Data Representation & Abstraction",
        question: "Q98. Which is an abstraction example?",
        options: [
            "A) CPU design",
            "B) GUI interface",
            "C) Binary code",
            "D) Machine code"
        ],
        answer: 1,
        explanation: "Hides complexity from user."
    },
    {
        topic: "Evaluation & Testing",
        question: "Q99. Which ensures correctness?",
        options: [
            "A) Coding",
            "B) Testing",
            "C) Planning",
            "D) Input"
        ],
        answer: 1,
        explanation: "Verifies output."
    },
    {
        topic: "Evaluation & Testing",
        question: "Q100. Which is best solution?",
        options: [
            "A) Fast & correct",
            "B) Long",
            "C) Complex",
            "D) Random"
        ],
        answer: 0,
        explanation: "Efficiency + correctness."
    }
]; // Make sure this is the closing bracket for your ENTIRE questions array!


// ... (Keep your massive questions array above this) ...

let currentQuestionIndex = 0;
let endIndex = 0; // Where the selected part ends
let timer;
let timeLeft = 45;

const startMenu = document.getElementById("start-menu");
const quizUI = document.getElementById("quiz-ui");

const topicEl = document.getElementById("topic");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const timeEl = document.getElementById("time");
const nextBtn = document.getElementById("next-btn");

// Function to calculate parts and start quiz
function startQuiz(partNumber) {
    const totalQuestions = questions.length;
    const quarter = Math.ceil(totalQuestions / 4); // Divide total by 4

    if (partNumber === 1) {
        currentQuestionIndex = 0;
        endIndex = quarter;
    } else if (partNumber === 2) {
        currentQuestionIndex = quarter;
        endIndex = quarter * 2;
    } else if (partNumber === 3) {
        currentQuestionIndex = quarter * 2;
        endIndex = quarter * 3;
    } else if (partNumber === 4) {
        currentQuestionIndex = quarter * 3;
        endIndex = totalQuestions; // Go till the very end
    }

    // Hide Start Menu, Show Quiz
    startMenu.style.display = "none";
    quizUI.style.display = "block";

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 45;
    timeEl.innerText = timeLeft;
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";

    const currentQ = questions[currentQuestionIndex];
    
    // Add Question number dynamically based on total array
    topicEl.innerText = `${currentQ.topic} (Q${currentQuestionIndex + 1} of ${endIndex})`;
    questionEl.innerText = currentQ.question;

    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.classList.add("option-btn");
        btn.onclick = () => checkAnswer(index, btn, currentQ.answer, currentQ.explanation);
        optionsEl.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            feedbackEl.innerHTML = "<span style='color: #d32f2f;'>⏳ Time Up!</span>";
            disableOptions();
            showCorrectAnswer();
            nextBtn.style.display = "block";
        }
    }, 1000);
}

function checkAnswer(selectedIndex, btn, correctIndex, explanation) {
    clearInterval(timer);
    disableOptions();

    if (selectedIndex === correctIndex) {
        btn.classList.add("correct");
        feedbackEl.innerHTML = `<span style='color: #0d652d;'>✅ Right! <br><small style="color:#555; font-size:14px; font-weight:400;">${explanation}</small></span>`;
    } else {
        btn.classList.add("wrong");
        feedbackEl.innerHTML = `<span style='color: #b31412;'>❌ Wrong! <br><small style="color:#555; font-size:14px; font-weight:400;">${explanation}</small></span>`;
        showCorrectAnswer();
    }
    nextBtn.style.display = "block";
}

function disableOptions() {
    // Only target buttons inside the #options container
    const btns = document.getElementById("options").querySelectorAll(".option-btn");
    btns.forEach(b => {
        b.style.pointerEvents = "none";
        b.style.opacity = "0.8";
    });
}

function showCorrectAnswer() {
    // Only target buttons inside the #options container
    const btns = document.getElementById("options").querySelectorAll(".option-btn");
    const correctIndex = questions[currentQuestionIndex].answer;
    if(btns[correctIndex]) {
        btns[correctIndex].classList.add("correct"); // Now the right answer will turn green!
    }
}

nextBtn.onclick = () => {
    currentQuestionIndex++;
    // Check if we have reached the end of the selected part
    if (currentQuestionIndex < endIndex && currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        questionEl.innerHTML = "🎉 Part Complete! <br><span style='font-size:16px; color:#555;'>You have successfully finished this section of the quiz.</span>";
        optionsEl.innerHTML = "";
        topicEl.innerText = "Completed";
        document.querySelector('.timer-box').style.display = "none";
        feedbackEl.innerHTML = "";
        nextBtn.innerText = "🏠 Back to Menu";
        
        // Change button to reload the page to go back to the menu
        nextBtn.onclick = () => location.reload(); 
        nextBtn.style.display = "block";
    }
};

// DO NOT call loadQuestion() at the bottom anymore. The startQuiz() function triggers it now.