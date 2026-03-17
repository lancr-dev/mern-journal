import { ZapIcon } from 'lucide-react';
import '../index.css';

const RateLimitedUI = () => {
  return (
    <div className='rate-container'>
      <div className='rate-card'>
        <div className='rate-content'>
          <div className='rate-icon-wrapper'>
            <ZapIcon className='rate-icon' />
          </div>

          <div className='rate-text'>
            <h3 className='rate-title'>Rate Limit Reached</h3>

            <p className='rate-message'>
              You've made too many requests in a short period. Please wait a
              moment.
            </p>

            <p className='rate-submessage'>
              Try again in a few seconds for the best experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;
