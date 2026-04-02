import React, { useState } from 'react';
import styled from 'styled-components';

const DownloadButton = ({ href, download, className }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleClick = (e) => {
    if (!isDownloading) {
      setIsDownloading(true);
      
      // Trigger the actual download
      const link = document.createElement('a');
      link.href = href;
      link.download = download;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // The animation in the CSS takes about 3.5s to complete
      // After it completes, the label becomes "Open"
      // We could potentially keep the state as is.
    }
  };

  return (
    <StyledWrapper className={className}>
      <div className="container">
        <label className="label">
          <input 
            type="checkbox" 
            className="input" 
            checked={isDownloading} 
            onChange={handleClick}
          />
          <span className="circle">
            <svg className="icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19V5m0 14-4-4m4 4 4-4" />
            </svg>
            <div className="square" />
          </span>
          <p className="title">Download</p>
          <p className="title">Open</p>
        </label>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  display: inline-block;

  .container {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .label {
    background-color: transparent;
    border: 2px solid #6366F1;
    display: flex;
    align-items: center;
    border-radius: 12px;
    width: 190px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    padding: 4px;
    position: relative;
    height: 52px;
    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.2);
  }

  .label:hover {
    background-color: rgba(99, 102, 241, 0.05);
    border-color: #818cf8;
  }

  .label::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: #fff;
    width: 8px;
    height: 8px;
    transition: all 0.4s ease;
    border-radius: 100%;
    margin: auto;
    opacity: 0;
    visibility: hidden;
  }

  .label .input {
    display: none;
  }

  .label .title {
    font-size: 14px;
    font-weight: 700;
    color: #fff;
    transition: all 0.4s ease;
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    margin: 0;
    letter-spacing: 0.02em;
  }

  .label .title:last-child {
    opacity: 0;
    visibility: hidden;
    color: #22C55E;
  }

  .label .circle {
    height: 40px;
    width: 40px;
    border-radius: 9px;
    background-color: #6366F1;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
    overflow: hidden;
  }

  .label .circle .icon {
    color: #fff;
    width: 22px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    transition: all 0.4s ease;
  }

  .label .circle .square {
    aspect-ratio: 1;
    width: 12px;
    border-radius: 2px;
    background-color: #fff;
    opacity: 0;
    visibility: hidden;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    transition: all 0.4s ease;
  }

  .label .circle::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    background-color: #4F46E5;
    width: 100%;
    height: 0;
    transition: all 0.4s ease;
  }

  .label:has(.input:checked) {
    width: 52px;
    border-radius: 50%;
    animation: installed 0.4s cubic-bezier(0.4, 0, 0.2, 1) 3.5s forwards;
  }

  .label:has(.input:checked)::before {
    animation: rotate 3s ease-in-out 0.4s forwards;
  }

  .label .input:checked + .circle {
    border-radius: 50%;
    animation:
      pulse 1s forwards,
      circleDelete 0.2s ease 3.5s forwards;
    rotate: 180deg;
  }

  .label .input:checked + .circle::before {
    animation: installing 3s ease-in-out forwards;
  }

  .label .input:checked + .circle .icon {
    opacity: 0;
    visibility: hidden;
  }

  .label .input:checked ~ .circle .square {
    opacity: 1;
    visibility: visible;
  }

  .label .input:checked ~ .title {
    opacity: 0;
    visibility: hidden;
  }

  .label .input:checked ~ .title:last-child {
    animation: showInstalledMessage 0.4s ease 3.5s forwards;
  }

  @keyframes pulse {
    0% {
      scale: 0.95;
      box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4);
    }
    70% {
      scale: 1;
      box-shadow: 0 0 0 16px rgba(255, 255, 255, 0);
    }
    100% {
      scale: 0.95;
      box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
    }
  }

  @keyframes installing {
    from { height: 0; }
    to { height: 100%; }
  }

  @keyframes rotate {
    0% {
      transform: rotate(-90deg) translate(24px) rotate(0);
      opacity: 1;
      visibility: visible;
    }
    99% {
      transform: rotate(270deg) translate(24px) rotate(270deg);
      opacity: 1;
      visibility: visible;
    }
    100% {
      opacity: 0;
      visibility: hidden;
    }
  }

  @keyframes installed {
    100% {
      width: 150px;
      border-color: #22C55E;
      border-radius: 12px;
    }
  }

  @keyframes circleDelete {
    100% {
      opacity: 0;
      visibility: hidden;
    }
  }

  @keyframes showInstalledMessage {
    100% {
      opacity: 1;
      visibility: visible;
      right: 50%;
      transform: translate(50%, -50%);
    }
  }
`;

export default DownloadButton;
